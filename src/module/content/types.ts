// The content API shapes: what the backend serves and what the app stores on the phone (SQLite).
// The contract: docs/backend-content.md, as changed by the backend's plan (docs/backend-content-progress-plan.md).
import type { Item, LessonContent, LessonSection } from '../lesson/types'

/** An exam part of the subject's paper (religion: 12 parts, `q` on a section points to one). */
export type ContentExamPart = { n: number; qn: number; label: string; title: string; marks: number }

/** One question. `id` is stable forever: progress and mistakes will point to it. */
export type ContentItem = Item & { id: string }

/** One section of a lesson = one exam part (`q`). */
export type ContentSection = Omit<LessonSection, 'items'> & { id: string; items: ContentItem[] }

/** One lesson as the backend sends it. `hash` changes whenever anything inside it changes. */
export type ContentLesson = Omit<LessonContent, 'sections'> & {
  /** Unit number in the book (1 …). */
  unit: number
  /** Lesson number inside its unit (1 …); null for a special part. */
  n: number | null
  /** `special`: a special part of the unit (math «تمرينات ومسائل», maps…), always after the lessons. Missing = lesson. */
  kind?: 'lesson' | 'special'
  /** Open without a subscription. */
  free?: boolean
  /** The student has no access: `sections` is empty. */
  locked?: boolean
  hash: string
  sections: ContentSection[]
}

/** The whole subject, for the «تحميل» button. */
export type ContentSubject = {
  id: string
  grade: string
  version: number
  title: string
  /** Exam parts whose items and options are shuffled on every visit. */
  shuffle: number[]
  examParts: ContentExamPart[]
  units: { n: number; title: string; lessons: ContentLesson[] }[]
}

/** One subject in the manifest: enough to show the download size and to find what changed. */
export type ManifestSubject = {
  id: string
  version: number
  /** `full`: running subscription to the subject. `free`: only the free lessons have content (no «تحميل»). */
  access?: 'full' | 'free'
  /** Bytes of the full subject JSON, and what actually goes over the network (gzip). */
  size: number
  gzipSize: number
  /** Hash of everything in the subject except its lessons (title, exam parts, units). Changed → the app downloads the subject again. */
  metaHash: string
  lessons: { id: string; hash: string }[]
}

/** What the app asks for on every launch (when online). */
export type ContentManifest = { grade: string; subjects: ManifestSubject[] }
