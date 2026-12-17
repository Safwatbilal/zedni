import { Capacitor } from '@capacitor/core'
import { sqliteDb } from '@/module/content/db'

/**
 * Answers waiting to reach the backend (case 8 of docs/backend-content.md), same idea as the outbox in
 * tredro-mandoub/lib/db/outbox.ts: every answer is one record with an id made on the phone, kept until the
 * server accepts it. Native: SQLite table answers_outbox. Web (dev) or SQLite failing: localStorage,
 * so a record is never lost. Both are always read together.
 */
export type AnswerRecord = {
  type: 'answer'
  /** Made on the phone; the same on every send, so the backend counts it once. */
  id: string
  itemId: string
  lessonId: string
  correct: boolean
  score: number
  max: number
  /** Time on the phone when the student answered (ISO, with offset). */
  answeredAt: string
  /** practice: lesson section / «تدرّب» / «صحّح الأخطاء»; exam: a timed paper. */
  mode: 'practice' | 'exam'
}

/** A finished section (its score replaces the previous one, like on the phone). */
export type SectionRecord = {
  type: 'section'
  id: string
  sectionId: string
  lessonId: string
  score: number
  max: number
  /** Time on the phone when the student finished it (ISO, with offset). */
  finishedAt: string
}

export type OutboxRecord = AnswerRecord | SectionRecord
const timeOf = (r: OutboxRecord) => (r.type === 'section' ? r.finishedAt : r.answeredAt)

const LS_KEY = 'zedni:outbox'
const lsRead = (): OutboxRecord[] => {
  try {
    const v = JSON.parse(localStorage.getItem(LS_KEY) ?? '[]')
    return Array.isArray(v) ? v : []
  } catch {
    return []
  }
}
const lsWrite = (rs: OutboxRecord[]) => localStorage.setItem(LS_KEY, JSON.stringify(rs))

const native = Capacitor.isNativePlatform()

export async function enqueue(r: OutboxRecord): Promise<void> {
  if (native) {
    try {
      const db = await sqliteDb()
      await db.run('INSERT OR IGNORE INTO answers_outbox (id, body, created_at) VALUES (?, ?, ?)', [r.id, JSON.stringify(r), Date.now()])
      return
    } catch {
      // fall through: never lose an answer
    }
  }
  lsWrite([...lsRead(), r])
}

/** Oldest first. */
export async function pending(limit = 200): Promise<OutboxRecord[]> {
  let rows: OutboxRecord[] = []
  if (native) {
    try {
      const db = await sqliteDb()
      rows = ((await db.query('SELECT body FROM answers_outbox ORDER BY created_at LIMIT ?', [limit])).values ?? []).map((x: { body: string }) => JSON.parse(x.body))
    } catch {
      rows = []
    }
  }
  return [...rows, ...lsRead()].sort((a, b) => timeOf(a).localeCompare(timeOf(b))).slice(0, limit)
}

export async function removeRecords(ids: string[]): Promise<void> {
  if (!ids.length) return
  const set = new Set(ids)
  if (native) {
    try {
      const db = await sqliteDb()
      await db.executeSet(ids.map((id) => ({ statement: 'DELETE FROM answers_outbox WHERE id = ?', values: [id] })), true)
    } catch {
      // the localStorage copy below still goes
    }
  }
  const ls = lsRead()
  if (ls.some((r) => set.has(r.id))) lsWrite(ls.filter((r) => !set.has(r.id)))
}

export async function pendingCount(): Promise<number> {
  return (await pending(10_000)).length
}
