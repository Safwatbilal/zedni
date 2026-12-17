// Export the religion content (TypeScript in src/) to the JSON the backend will serve.
// Run: npx tsx scripts/export-content.ts
//
// Writes content-export/ (not shipped with the app; the app reads the backend's copy):
//   manifest.json            GET /content/manifest/          what the app checks on every launch
//   subjects/religion.json   GET /content/subjects/religion/ the whole subject: «تحميل», and studying online without it
//   lessons/<id>.json        GET /content/lessons/<id>/      one lesson, for updates
// These files were the backend's first upload (docs/backend-content.md). The backend now owns the content: a fix is
// made in its files, so run this only to send it a fresh export it asked for.
//
// Ids are deterministic on this first export (`rel-1-1.q1.3` = lesson, exam part, position), so running it twice
// gives the same files. Once the backend owns the content it keeps these ids and never derives new ones from position.
// The subject `version` goes up by 1 only when something in it changed since the last export.

import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { gzipSync } from 'node:zlib'
import { RELIGION_PARTS, RELIGION_SHUFFLE } from '../src/module/lesson/content/religion/exam-parts'
import { RELIGION_BOOK_UNITS, RELIGION_CHAPTERS } from '../src/module/lesson/content/religion/book'
import { RELIGION_LESSON_LIST } from '../src/module/lesson/content/religion/lessons'
import type { ContentLesson, ContentManifest, ContentSubject } from '../src/module/content/types'

const OUT = join(import.meta.dirname, '..', 'content-export')
const SUBJECT = 'religion'

const hash = (v: unknown) => createHash('sha256').update(JSON.stringify(v)).digest('hex').slice(0, 16)

/** One lesson in the API shape: raw sections in book order (the app sorts and titles them from the exam parts). */
function lessonJson(id: string, unit: number, n: number): ContentLesson {
  const src = RELIGION_LESSON_LIST.find((l) => l.id === id)!
  const body = {
    id,
    unit,
    n,
    title: src.title,
    pages: src.pages,
    unitKey: src.unitKey,
    rules: src.rules,
    sections: src.sections
      .filter((s) => s.items.length)
      .map((s) => {
        const sid = `${id}.q${s.q}`
        return { id: sid, q: s.q, title: s.title, page: s.page, hint: s.hint, items: s.items.map((it, i) => ({ id: `${sid}.${i + 1}`, ...it })) }
      }),
  }
  return { ...body, hash: hash(body) }
}

// Only lessons that have content: the rest of the book is still being written.
const units = RELIGION_BOOK_UNITS.map((u) => ({
  n: u.n,
  title: u.title,
  lessons: RELIGION_CHAPTERS.filter((c) => c.unit === u.n).flatMap((c) =>
    c.lessons.flatMap((l, i) => (RELIGION_LESSON_LIST.some((x) => x.id === l.id) ? [lessonJson(l.id, u.n, i + 1)] : [])),
  ),
}))
const lessons = units.flatMap((u) => u.lessons)

const subjectAt = (version: number): ContentSubject => ({
  id: SUBJECT,
  grade: 'ninth',
  version,
  title: 'التربية الدينية الإسلامية',
  shuffle: RELIGION_SHUFFLE,
  examParts: RELIGION_PARTS,
  units,
})

// Version: same as last time if nothing changed, otherwise +1.
const subjectPath = join(OUT, 'subjects', `${SUBJECT}.json`)
const prev: ContentSubject | undefined = existsSync(subjectPath) ? JSON.parse(readFileSync(subjectPath, 'utf8')) : undefined
const version = !prev ? 1 : JSON.stringify(subjectAt(prev.version)) === JSON.stringify(prev) ? prev.version : prev.version + 1
const subjectText = JSON.stringify(subjectAt(version))

const manifest: ContentManifest = {
  grade: 'ninth',
  subjects: [
    {
      id: SUBJECT,
      version,
      size: Buffer.byteLength(subjectText),
      gzipSize: gzipSync(subjectText).length,
      metaHash: hash({ ...subjectAt(0), version: 0, units: units.map((u) => ({ n: u.n, title: u.title })) }),
      lessons: lessons.map((l) => ({ id: l.id, hash: l.hash })),
    },
  ],
}

rmSync(join(OUT, 'lessons'), { recursive: true, force: true })
mkdirSync(join(OUT, 'subjects'), { recursive: true })
mkdirSync(join(OUT, 'lessons'), { recursive: true })
writeFileSync(subjectPath, subjectText)
for (const l of lessons) writeFileSync(join(OUT, 'lessons', `${l.id}.json`), JSON.stringify(l))
writeFileSync(join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 2))

const items = lessons.reduce((a, l) => a + l.sections.reduce((b, s) => b + s.items.length, 0), 0)
const kb = (n: number) => Math.round(n / 1024)
console.log(`${SUBJECT}: v${version}, ${lessons.length} lessons, ${items} items, ${kb(manifest.subjects[0].size)} KB (${kb(manifest.subjects[0].gzipSize)} KB gzip)`)
