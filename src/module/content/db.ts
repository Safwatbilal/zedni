import { Capacitor } from '@capacitor/core'
import { CapacitorSQLite, SQLiteConnection, type SQLiteDBConnection } from '@capacitor-community/sqlite'
import type { ContentLesson, ContentSubject } from './types'

/**
 * Downloaded content on the phone. Android / iOS: SQLite (`zedni-content`), two tables
 * (a third one, answers_outbox, belongs to module/progress/outbox.ts):
 *   subjects(id, version, meta, saved_at)   meta = the subject without its lessons (title, exam parts, units)
 *   lessons(id, subject, hash, body)        body = the lesson JSON as the backend sent it
 * A subject row is written last, in the same transaction as its lessons: a subject without a row is not
 * downloaded, so a cut download never shows as «محمّلة».
 * Web (dev only): the same data in localStorage, so the flow can be tried in the browser.
 */

export type SubjectMeta = Omit<ContentSubject, 'units'> & {
  units: { n: number; title: string }[]
  /** From the manifest at download time: tells the update check whether the subject itself changed. */
  metaHash?: string
}
export type SavedSubject = { meta: SubjectMeta; lessons: ContentLesson[] }

type Store = {
  /** Every downloaded subject with its lessons. */
  loadAll(): Promise<SavedSubject[]>
  /** Replace a whole subject (first download). */
  saveSubject(meta: SubjectMeta, lessons: ContentLesson[]): Promise<void>
  /** Apply an update: changed / new lessons, removed lesson ids, new version. One transaction. */
  patchSubject(meta: SubjectMeta, upsert: ContentLesson[], remove: string[]): Promise<void>
  removeSubject(id: string): Promise<void>
}

const SCHEMA = `
CREATE TABLE IF NOT EXISTS subjects (id TEXT PRIMARY KEY NOT NULL, version INTEGER NOT NULL, meta TEXT NOT NULL, saved_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS lessons (id TEXT PRIMARY KEY NOT NULL, subject TEXT NOT NULL, hash TEXT NOT NULL, body TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS lessons_subject ON lessons (subject);
CREATE TABLE IF NOT EXISTS answers_outbox (id TEXT PRIMARY KEY NOT NULL, body TEXT NOT NULL, created_at INTEGER NOT NULL);
`

const DB = 'zedni-content'
let ready: Promise<SQLiteDBConnection> | undefined
/** The one SQLite connection (content + answers outbox). Native only. */
export const sqliteDb = () =>
  (ready ??= (async () => {
    const conn = new SQLiteConnection(CapacitorSQLite)
    await conn.checkConnectionsConsistency().catch(() => undefined)
    const exists = (await conn.isConnection(DB, false)).result
    const c = exists ? await conn.retrieveConnection(DB, false) : await conn.createConnection(DB, false, 'no-encryption', 1, false)
    await c.open()
    await c.execute(SCHEMA)
    return c
  })())

function sqliteStore(): Store {
  const db = sqliteDb
  const lessonRows = (subject: string, ls: ContentLesson[]) =>
    ls.map((l) => ({ statement: 'INSERT OR REPLACE INTO lessons (id, subject, hash, body) VALUES (?, ?, ?, ?)', values: [l.id, subject, l.hash, JSON.stringify(l)] }))
  const subjectRow = (meta: SubjectMeta) => ({
    statement: 'INSERT OR REPLACE INTO subjects (id, version, meta, saved_at) VALUES (?, ?, ?, ?)',
    values: [meta.id, meta.version, JSON.stringify(meta), Date.now()],
  })

  return {
    async loadAll() {
      const c = await db()
      const subjects = (await c.query('SELECT id, meta FROM subjects')).values ?? []
      return Promise.all(
        subjects.map(async (s: { id: string; meta: string }) => ({
          meta: JSON.parse(s.meta) as SubjectMeta,
          lessons: ((await c.query('SELECT body FROM lessons WHERE subject = ?', [s.id])).values ?? []).map((r: { body: string }) => JSON.parse(r.body) as ContentLesson),
        })),
      )
    },
    async saveSubject(meta, lessons) {
      const c = await db()
      await c.executeSet(
        [{ statement: 'DELETE FROM subjects WHERE id = ?', values: [meta.id] }, { statement: 'DELETE FROM lessons WHERE subject = ?', values: [meta.id] }, ...lessonRows(meta.id, lessons), subjectRow(meta)],
        true,
      )
    },
    async patchSubject(meta, upsert, remove) {
      const c = await db()
      await c.executeSet([...remove.map((id) => ({ statement: 'DELETE FROM lessons WHERE id = ?', values: [id] })), ...lessonRows(meta.id, upsert), subjectRow(meta)], true)
    },
    async removeSubject(id) {
      const c = await db()
      await c.executeSet([{ statement: 'DELETE FROM subjects WHERE id = ?', values: [id] }, { statement: 'DELETE FROM lessons WHERE subject = ?', values: [id] }], true)
    },
  }
}

/** Browser fallback: one localStorage key per subject, written in one go (so also all-or-nothing). */
function webStore(): Store {
  const KEY = 'zedni:content:'
  const read = (id: string): SavedSubject | undefined => {
    const raw = localStorage.getItem(KEY + id)
    return raw ? (JSON.parse(raw) as SavedSubject) : undefined
  }
  const write = (s: SavedSubject) => localStorage.setItem(KEY + s.meta.id, JSON.stringify(s))
  return {
    async loadAll() {
      return Object.keys(localStorage)
        .filter((k) => k.startsWith(KEY))
        .flatMap((k) => read(k.slice(KEY.length)) ?? [])
    },
    async saveSubject(meta, lessons) {
      write({ meta, lessons })
    },
    async patchSubject(meta, upsert, remove) {
      const cur = read(meta.id)?.lessons ?? []
      const ids = new Set([...remove, ...upsert.map((l) => l.id)])
      write({ meta, lessons: [...cur.filter((l) => !ids.has(l.id)), ...upsert] })
    },
    async removeSubject(id) {
      localStorage.removeItem(KEY + id)
    },
  }
}

export const contentDb: Store = Capacitor.isNativePlatform() ? sqliteStore() : webStore()
