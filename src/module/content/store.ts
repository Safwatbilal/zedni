import { Network } from '@capacitor/network'
import { useEffect } from 'react'
import { create } from 'zustand'
import { LESSONS } from '@/module/lesson/content'
import type { LessonContent } from '@/module/lesson/types'
import { migrateMistakeKeys } from '@/module/lesson/mistakes'
import { migrateSectionKeys } from '@/module/lesson/progress'
import { useAuthStore } from '@/module/auth/store/auth-store'
import { useHomeStore } from '@/module/home/store'
import { getLesson, getManifest, getSubject } from './api'
import { lessonFlags } from './flags'
import { buildStructure, structures } from './structure'
import { contentDb, type SavedSubject, type SubjectMeta } from './db'
import type { ContentExamPart, ContentLesson, ContentManifest, ManifestSubject } from './types'

/**
 * Subjects whose content comes from the backend (only religion for now). Two ways:
 * - Downloaded («تحميل» on the subject page): saved on the phone (SQLite), read into `LESSONS` at launch, works offline.
 *   When online the manifest is checked and only what changed is fetched (case 2 of docs/backend-content.md).
 * - Not downloaded: while online, the subject is fetched when the student opens it and kept **in memory only**
 *   for this session. Nothing is saved. Offline it is not there.
 * Either way every page keeps reading `LESSONS[id]` as before.
 */
export const DOWNLOADABLE = ['religion'] as const

/**
 * The lesson as the pages show it: sections in the order of the exam paper, each titled from its part
 * (the subject's `examParts`, sent by the backend). Empty sections are dropped.
 */
const shapeLesson = (parts: ContentExamPart[]) => (l: LessonContent): LessonContent => ({
  ...l,
  sections: [...l.sections]
    .filter((s) => s.items.length)
    .sort((a, b) => (a.q ?? 0) - (b.q ?? 0))
    .map((s) => {
      const p = parts.find((x) => x.n === s.q)
      return p ? { ...s, title: `${p.label}: ${p.title}`, hint: s.hint || `بالفحص ${p.marks} درجة` } : s
    }),
})

type Status = { state: 'idle' } | { state: 'downloading'; progress: number } | { state: 'error' }

type Content = {
  /** Downloaded subjects: id → version. */
  saved: Record<string, number>
  /** Subjects fetched online for this session (not downloaded). */
  live: Record<string, 'loading' | 'ready' | 'error'>
  status: Record<string, Status>
  manifest?: ContentManifest
  /** false: the last manifest request failed (offline or server down). */
  online: boolean
  /** Goes up every time LESSONS changes, so lists re-render. */
  rev: number
  download: (id: string) => Promise<void>
  /** Fetch the manifest if we don't have it (for the download size). */
  loadManifest: () => Promise<void>
  /** Not downloaded and online: bring the subject into memory for this session. */
  loadLive: (id: string) => Promise<void>
}

export const useContent = create<Content>()((set, get) => ({
  saved: {},
  live: {},
  status: {},
  online: true,
  rev: 0,
  loadManifest: async () => {
    if (get().manifest) return
    await fetchManifest()
  },
  loadLive: async (id) => {
    const s = get()
    if (s.saved[id] !== undefined || s.live[id] === 'loading' || s.live[id] === 'ready') return
    set((x) => ({ live: { ...x.live, [id]: 'loading' } }))
    try {
      const subject = await getSubject(id, grade(), 0, () => {})
      const { units, ...rest } = subject
      // Downloaded meanwhile: the saved copy wins
      if (get().saved[id] !== undefined) return
      apply({ meta: { ...rest, units: units.map((u) => ({ n: u.n, title: u.title })) }, lessons: units.flatMap((u) => u.lessons) }, false)
      set((x) => ({ live: { ...x.live, [id]: 'ready' }, online: true }))
    } catch {
      set((x) => ({ live: { ...x.live, [id]: 'error' } }))
    }
  },
  download: async (id) => {
    const cur = get().status[id]
    if (cur?.state === 'downloading') return
    const setStatus = (s: Status) => set((x) => ({ status: { ...x.status, [id]: s } }))
    setStatus({ state: 'downloading', progress: 0 })
    try {
      const m = (await fetchManifest(true))?.subjects.find((s) => s.id === id)
      const subject = await getSubject(id, grade(), m?.gzipSize ?? 0, (progress) => setStatus({ state: 'downloading', progress }))
      const { units, ...rest } = subject
      const meta: SubjectMeta = { ...rest, metaHash: m?.metaHash, units: units.map((u) => ({ n: u.n, title: u.title })) }
      const lessons = units.flatMap((u) => u.lessons)
      // Written in one transaction: if the app dies here the subject is simply not downloaded.
      await contentDb.saveSubject(meta, lessons)
      apply({ meta, lessons })
      setStatus({ state: 'idle' })
    } catch {
      setStatus({ state: 'error' })
    }
  },
}))

const grade = () => useHomeStore.getState().grade

/** Lesson ids currently in LESSONS for each downloaded subject. */
const inLessons: Record<string, string[]> = {}

/** Put a subject's lessons into LESSONS (replacing what was there for it). `saved` = it comes from the phone. */
function apply({ meta, lessons }: SavedSubject, saved = true) {
  for (const id of inLessons[meta.id] ?? []) {
    delete LESSONS[id]
    delete lessonFlags[id]
  }
  const shape = shapeLesson(meta.examParts ?? [])
  for (const l of lessons) {
    // A locked lesson stays in the list (title, pages) with no sections; the lock comes from lessonFlags
    LESSONS[l.id] = shape(toLesson(l))
    lessonFlags[l.id] = { free: !!l.free, locked: !!l.locked }
  }
  inLessons[meta.id] = lessons.map((l) => l.id)
  // Units, lessons and exam parts for the lists and exams come from this copy too
  buildStructure(meta, lessons)
  // Scores and mistakes saved by position before (older builds) move to the section / question ids
  migrateSectionKeys(inLessons[meta.id])
  migrateMistakeKeys(inLessons[meta.id])
  useContent.setState((s) => (saved ? { saved: { ...s.saved, [meta.id]: meta.version }, rev: s.rev + 1 } : { rev: s.rev + 1 }))
}

/** The API lesson as the app's LessonContent (item and section ids stay on the objects, unused for now). */
const toLesson = ({ unit: _u, n: _n, hash: _h, kind: _k, free: _f, locked: _l, ...l }: ContentLesson): LessonContent => l as unknown as LessonContent

async function fetchManifest(force = false): Promise<ContentManifest | undefined> {
  if (!force && useContent.getState().manifest) return useContent.getState().manifest
  // Content needs a session: before sign-in there is nothing to ask (sign-in calls refreshContent)
  if (!useAuthStore.getState().accessToken) return
  try {
    const manifest = await getManifest(grade()).catch(async (e) => {
      // The grade changed on the server (another device, or the profile): take it and ask again once
      if ((e as { code?: string }).code !== 'content.errors.otherGrade') throw e
      const { pullMe } = await import('@/module/account/me')
      await pullMe()
      return getManifest(grade())
    })
    useContent.setState({ manifest, online: true })
    return manifest
  } catch (e) {
    useContent.setState({ online: false })
    if (force) throw e
  }
}

/** Bring one downloaded subject up to the manifest: only the lessons whose hash changed. */
async function update(saved: SavedSubject, m: ManifestSubject) {
  const have = new Map(saved.lessons.map((l) => [l.id, l.hash]))
  const changed = m.lessons.filter((l) => have.get(l.id) !== l.hash).map((l) => l.id)
  const removed = saved.lessons.filter((l) => !m.lessons.some((x) => x.id === l.id)).map((l) => l.id)
  const metaChanged = saved.meta.metaHash !== m.metaHash
  // Most of it changed, or the subject itself (exam parts, units): take the whole subject again.
  if (metaChanged || changed.length > m.lessons.length / 2) {
    await useContent.getState().download(saved.meta.id)
    return
  }
  const upsert = await Promise.all(changed.map(getLesson))
  const meta = { ...saved.meta, version: m.version }
  await contentDb.patchSubject(meta, upsert, removed)
  const ids = new Set([...removed, ...changed])
  apply({ meta, lessons: [...saved.lessons.filter((l) => !ids.has(l.id)), ...upsert] })
}

/**
 * Called once before the app renders: downloaded lessons → LESSONS. Never throws and never waits for the network.
 * The update check runs after, in the background.
 */
export async function initContent() {
  let all: SavedSubject[] = []
  try {
    all = await contentDb.loadAll()
    all.forEach((s) => apply(s))
  } catch {
    // Storage broken: the app still opens, the subject just shows as not downloaded.
  }
  void checkUpdates(all)
}

async function checkUpdates(all: SavedSubject[]) {
  const net = await Network.getStatus().catch(() => ({ connected: navigator.onLine }))
  if (!net.connected) return useContent.setState({ online: false })
  const manifest = await fetchManifest(false)
  if (!manifest) return
  for (const s of all) {
    const m = manifest.subjects.find((x) => x.id === s.meta.id)
    // access changes (subscribed / ended) change metaHash, not necessarily version
    if (m && (m.version !== s.meta.version || m.metaHash !== s.meta.metaHash)) await update(s, m).catch(() => undefined)
  }
}

/** Try a failed online load again (the page asks for it again on the next render). */
export const retryLive = (id: string) =>
  useContent.setState((s) => {
    const live = { ...s.live }
    delete live[id]
    return { live, rev: s.rev + 1 }
  })

/**
 * Sign-out / grade change: every subject leaves the phone (SQLite and memory). The next student, or the new
 * grade, starts from its own manifest.
 */
export async function clearAllContent() {
  for (const [id, ids] of Object.entries(inLessons)) {
    for (const l of ids) {
      delete LESSONS[l]
      delete lessonFlags[l]
    }
    delete inLessons[id]
    delete structures[id]
  }
  const saved = await contentDb.loadAll().catch(() => [] as SavedSubject[])
  await Promise.all(saved.map((s) => contentDb.removeSubject(s.meta.id).catch(() => undefined)))
  useContent.setState((s) => ({ saved: {}, live: {}, status: {}, manifest: undefined, rev: s.rev + 1 }))
}

/**
 * Ask the backend again now: after a code is activated (access → full) or after login. A downloaded subject
 * whose `metaHash` changed downloads again; a subject studied online is fetched again on the next render.
 */
export async function refreshContent() {
  useContent.setState((s) => ({ live: Object.fromEntries(Object.entries(s.live).filter(([, v]) => v === 'loading')), rev: s.rev + 1 }))
  await fetchManifest(true).catch(() => undefined)
  await contentDb.loadAll().then(checkUpdates).catch(() => undefined)
}

// Content needs the student's token: signing in brings the manifest and the student's own copy.
useAuthStore.subscribe((s, prev) => {
  if (s.accessToken && !prev.accessToken) void refreshContent()
})

/** Back online: re-check updates, and let pages waiting for an online subject try again. */
Network.addListener('networkStatusChange', (s) => {
  if (!s.connected) return useContent.setState((x) => ({ rev: x.rev + 1 }))
  for (const [id, v] of Object.entries(useContent.getState().live)) if (v === 'error') retryLive(id)
  useContent.setState((x) => ({ online: true, rev: x.rev + 1 }))
  void contentDb.loadAll().then(checkUpdates).catch(() => undefined)
}).catch(() => undefined)

/**
 * For pages that need a backend subject's lessons: starts the online fetch if the subject is not downloaded,
 * and says what to show meanwhile. `ready` = its lessons are in LESSONS.
 */
export function useSubjectContent(id: string | undefined): 'ready' | 'loading' | 'offline' | 'error' | 'none' {
  const known = !!id && (DOWNLOADABLE as readonly string[]).includes(id)
  const saved = useContent((s) => (id ? s.saved[id] : undefined))
  const live = useContent((s) => (id ? s.live[id] : undefined))
  const loadLive = useContent((s) => s.loadLive)
  // rev goes up when the phone comes back online: try again then
  const rev = useContent((s) => s.rev)
  useEffect(() => {
    if (known && saved === undefined && live === undefined && navigator.onLine) void loadLive(id!)
  }, [known, saved, live, id, loadLive, rev])
  if (!known) return 'none'
  if (saved !== undefined || live === 'ready') return 'ready'
  if (live === 'error') return 'error'
  if (live === 'loading') return 'loading'
  return navigator.onLine ? 'loading' : 'offline'
}
