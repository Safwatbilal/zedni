import type { Item, LessonContent } from '../types'

// A drawing with many labels is hard to answer in one go (and by voice: «واحد … اثنان … عشرة»).
// The exam's drawing question is 8 marks, 2 per label = about 4 labels, so a drawing with 8 or more
// labels is split into parts of about that size: the same picture, each part numbering its own
// labels from 1 while the other parts' spots stay covered with blank boxes (2026-12-16).

const SPLIT_FROM = 8
const PER_PART = 5

type Label = Extract<Item, { kind: 'label' }>

function splitLabel(item: Label): Item[] {
  const n = item.labels.length
  if (n < SPLIT_FROM) return [item]
  const parts = Math.ceil(n / PER_PART)
  // Even sizes, in the book's order (neighbouring numbers sit near each other on the drawing)
  const sizes = Array.from({ length: parts }, (_, i) => Math.floor(n / parts) + (i < n % parts ? 1 : 0))
  let from = 0
  return sizes.map((size, k) => {
    const labels = item.labels.slice(from, from + size)
    const cover = item.labels.filter((_, i) => i < from || i >= from + size).map(({ x, y, w, h }) => ({ x, y, w, h }))
    from += size
    const id = (item as { id?: string }).id
    return { ...item, ...(id ? { id: `${id}-p${k + 1}` } : {}), labels, cover, part: { n: k + 1, of: parts } } as Item
  })
}

/** Splits every big drawing of a lesson into parts (see above) */
export const splitBigLabels = (lesson: LessonContent): LessonContent => ({
  ...lesson,
  sections: lesson.sections.map((s) => ({ ...s, items: s.items.flatMap((it) => (it.kind === 'label' ? splitLabel(it) : [it])) })),
})
