import type { SciChapter } from '@/module/lesson/types'
import type { ContentExamPart, ContentLesson } from './types'

/**
 * A backend subject's units, lessons and exam parts, built from the backend's copy (downloaded or fetched online),
 * never from a list bundled in the app. So a lesson or special part the backend adds shows up without a new build.
 * Empty until the subject's content is loaded: the pages show the loading / offline gate meanwhile.
 */
export type SubjectStructure = {
  units: { n: number; title: string; lessons: number }[]
  /** One "chapter" per unit (religion has no chapters): its lessons, then its special parts. */
  chapters: SciChapter[]
  parts: ContentExamPart[]
  shuffle: number[]
}

export const structures: Record<string, SubjectStructure> = {}

const EMPTY: SubjectStructure = { units: [], chapters: [], parts: [], shuffle: [] }
export const structureOf = (id: string): SubjectStructure => structures[id] ?? EMPTY

/** "7 – 11" → [7, 11]; "9" → [9, 9]; nothing → [0, 0] */
const pagesOf = (s: string | undefined): [number, number] => {
  const ns = (s ?? '').match(/\d+/g)?.map(Number) ?? []
  return [ns[0] ?? 0, ns[ns.length - 1] ?? ns[0] ?? 0]
}

type Meta = { id: string; units: { n: number; title: string }[]; examParts: ContentExamPart[]; shuffle: number[] }

export function buildStructure(meta: Meta, lessons: ContentLesson[]) {
  // Inside a unit: lessons by number, then the special parts in the order the backend sent them (stable sort)
  const special = (l: ContentLesson) => (l.kind === 'special' ? 1 : 0)
  const sorted = [...lessons].sort((a, b) => a.unit - b.unit || special(a) - special(b) || (special(a) ? 0 : (a.n ?? 0) - (b.n ?? 0)))
  const chapters: SciChapter[] = meta.units.map((u) => {
    const ls = sorted.filter((l) => l.unit === u.n)
    const pages = ls.map((l) => pagesOf(l.pages as unknown as string))
    return {
      key: (ls[0] as { unitKey?: string } | undefined)?.unitKey ?? `${meta.id}-${u.n}`,
      unit: u.n,
      n: 1,
      title: u.title,
      pages: [pages[0]?.[0] ?? 0, pages[pages.length - 1]?.[1] ?? 0],
      lessons: ls.map((l, i) => ({ id: l.id, title: l.title, pages: pages[i], exercises: l.kind === 'special' || undefined })),
    }
  })
  structures[meta.id] = {
    units: meta.units.map((u) => ({ n: u.n, title: u.title, lessons: sorted.filter((l) => l.unit === u.n && l.kind !== 'special').length })),
    chapters,
    parts: meta.examParts ?? [],
    shuffle: meta.shuffle ?? [],
  }
}
