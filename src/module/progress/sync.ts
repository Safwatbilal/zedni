import axios from 'axios'
import { App } from '@capacitor/app'
import { create } from 'zustand'
import { Network } from '@capacitor/network'
import { api } from '@/lib/api'
import { useAuthStore } from '@/module/auth/store/auth-store'
import type { Item } from '@/module/lesson/types'
import { useMistakes } from '@/module/lesson/mistakes'
import { useProgress, type Score } from '@/module/lesson/progress'
import { enqueue, pending, pendingCount, removeRecords, type AnswerRecord } from './outbox'
import { itemId, useQStates, type QState, type QStateEntry } from './states'

/**
 * Answers → question states (on the phone, at once) → outbox → backend (when there is internet).
 * Same triggers as tredro-mandoub/components/layout/sync-on-reconnect.tsx: launch, back online, back to the
 * foreground, and every 20 s while connected and something is waiting.
 * Progress is step 3 of the backend's plan and not live yet: until VITE_PROGRESS_LIVE=true nothing is sent or pulled,
 * and records wait in the outbox (sending to a missing endpoint would answer 404, and a 4xx deletes the batch).
 * Contract: docs/backend-content.md (progress).
 */

const LIVE = import.meta.env.VITE_PROGRESS_LIVE === 'true'
const RETRY_MS = 20_000
const BATCH = 100

/**
 * What the profile shows about syncing. Syncing itself is silent (no notifications): it runs whenever the app
 * is open with internet, and the profile only says whether everything is saved.
 */
export const useSyncStatus = create<{ waiting: number; online: boolean; sending: boolean }>(() => ({
  waiting: 0,
  online: typeof navigator === 'undefined' ? true : navigator.onLine,
  sending: false,
}))

async function refreshWaiting() {
  useSyncStatus.setState({ waiting: await pendingCount() })
}

const uuid = () =>
  globalThis.crypto?.randomUUID?.() ??
  'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16)
  })

/** ISO time with the phone's offset: 2026-12-14T18:42:10+03:00 */
function isoLocal(t: number) {
  const d = new Date(t)
  const off = -d.getTimezoneOffset()
  const p = (n: number) => String(Math.floor(Math.abs(n))).padStart(2, '0')
  const local = new Date(t + off * 60_000).toISOString().slice(0, 19)
  return `${local}${off >= 0 ? '+' : '-'}${p(off / 60)}:${p(off % 60)}`
}

/**
 * One answered question. Changes its state now and queues it for the backend.
 * Questions without an id (content still bundled in the app) are not tracked.
 */
export function recordAnswer(a: { item: Item; lessonId: string; correct: boolean; score: number; max: number; mode: AnswerRecord['mode'] }) {
  const id = itemId(a.item)
  if (!id) return
  const at = Date.now()
  useQStates.getState().apply(id, a.correct, at)
  void enqueue({ type: 'answer', id: uuid(), itemId: id, lessonId: a.lessonId, correct: a.correct, score: a.score, max: a.max, answeredAt: isoLocal(at), mode: a.mode }).then(() => {
    void refreshWaiting()
    void flush()
  })
}

/** A finished section of downloaded content (called by the progress store when it saves the score). */
export function recordSection(a: { sectionId: string; lessonId: string; score: number; max: number; at: number }) {
  void enqueue({ type: 'section', id: uuid(), sectionId: a.sectionId, lessonId: a.lessonId, score: a.score, max: a.max, finishedAt: isoLocal(a.at) }).then(() => {
    void refreshWaiting()
    void flush()
  })
}

let inFlight: Promise<void> | null = null

/** Send what is waiting, oldest first, in batches. One run at a time. */
export function flush(): Promise<void> {
  if (!LIVE || !useAuthStore.getState().accessToken) return Promise.resolve()
  if (!inFlight) useSyncStatus.setState({ sending: true })
  return (inFlight ??= run().finally(() => {
    inFlight = null
    useSyncStatus.setState({ sending: false })
    void refreshWaiting()
  }))
}

async function run() {
  for (;;) {
    const batch = await pending(BATCH)
    if (!batch.length) return
    try {
      await api.post('/progress/sync/', {
        answers: batch.filter((r) => r.type !== 'section').map(({ type: _t, ...r }) => r),
        sections: batch.filter((r) => r.type === 'section').map(({ type: _t, ...r }) => r),
      })
      // 2xx: every record of the batch is settled (accepted, or refused one by one by the server).
      await removeRecords(batch.map((r) => r.id))
    } catch (e) {
      const status = axios.isAxiosError(e) ? e.response?.status : undefined
      // No answer, signed out, too many requests, server down: keep everything and try later.
      if (!status || status === 401 || status === 403 || status === 429 || status >= 500) return
      // Any other refusal of the whole request: a practice answer is not worth blocking the queue for.
      await removeRecords(batch.map((r) => r.id))
    }
  }
}

type RemoteState = { state: QState; day?: string; answeredAt: string }
type RemoteSection = { score: number; max: number; finishedAt: string }

/**
 * The student's progress saved on the backend (new phone, reinstall, other phone): question states, section scores.
 * Merged with the phone's: the newer one wins. Mistakes follow the states (wrong = in «صحّح الأخطاء»).
 */
async function pullProgress() {
  if (!LIVE || !useAuthStore.getState().accessToken) return
  try {
    const { data } = await api.get<{ states?: Record<string, RemoteState>; sections?: Record<string, RemoteSection> }>('/progress/', { timeout: 10_000 })
    const states: Record<string, QStateEntry> = {}
    for (const [id, r] of Object.entries(data.states ?? {})) states[id] = { s: r.state, day: r.day, at: Date.parse(r.answeredAt) || 0 }
    useQStates.getState().merge(states)
    const merged = useQStates.getState().items
    const ids = Object.keys(states)
    useMistakes.getState().syncIds(
      ids.filter((id) => merged[id]?.s === 'wrong').map((id) => ({ itemId: id, at: merged[id].at })),
      ids.filter((id) => merged[id] && merged[id].s !== 'wrong'),
    )
    const sections: Record<string, Score> = {}
    for (const [id, r] of Object.entries(data.sections ?? {})) sections[id] = { score: r.score, max: r.max, at: Date.parse(r.finishedAt) || 0 }
    useProgress.getState().merge(sections)
  } catch {
    // next launch
  }
}

let started = false

/** Called once at launch. */
export function startSync() {
  if (started) return
  started = true
  void refreshWaiting()
  void Network.getStatus()
    .then((n) => useSyncStatus.setState({ online: n.connected }))
    .catch(() => undefined)
  void pullProgress().then(flush)
  // Signed in during this session (or a new phone): bring the states, then send what waits.
  useAuthStore.subscribe((s, prev) => {
    if (s.accessToken && !prev.accessToken) void pullProgress().then(flush)
  })
  Network.addListener('networkStatusChange', (s) => {
    useSyncStatus.setState({ online: s.connected })
    if (s.connected) void flush()
  }).catch(() => undefined)
  App.addListener('appStateChange', (s) => {
    if (s.isActive) void flush()
  }).catch(() => undefined)
  // Safety net: the phone can say «connected» before the internet works.
  setInterval(() => {
    void (async () => {
      const net = await Network.getStatus().catch(() => ({ connected: navigator.onLine }))
      if (net.connected && (await pending(1)).length) await flush()
    })()
  }, RETRY_MS)
}
