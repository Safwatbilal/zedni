import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { LESSONS } from './content'

// أخطاء الطالب، محفوظة بالجهاز.
// البند اللي ما انحل صح بأول مرة ما بيرجع بآخر القسم: بينحفظ هون، والطالب بيرجعله
// من «أخطاء هذا الدرس» جوّا الدرس، أو من تبويب «صحّح الأخطاء» لكل الدروس.
// أول ما ينحل صح (بأي مكان) بينشال.
// Downloaded content: keyed by the question id, and its place (si, ii) is looked up again on every read, so a mistake
// follows its question through content updates and disappears if the question is deleted. On the backend the
// mistakes are the questions in state «wrong» (module/progress/states.ts); a new phone rebuilds them from there.

export type MistakeRef = { lessonId: string; si: number; ii: number; at: number; /** downloaded content only */ itemId?: string }

type Pos = Pick<MistakeRef, 'lessonId' | 'si' | 'ii'>

const posKey = (r: Pos) => `${r.lessonId}:${r.si}:${r.ii}`
const idAt = (r: Pos) => (LESSONS[r.lessonId]?.sections[r.si]?.items[r.ii] as { id?: string } | undefined)?.id

export const mistakeKey = (r: Pos & { itemId?: string }) => r.itemId ?? idAt(r) ?? posKey(r)

/** Where a question with this id is now (its lesson is the id's first part). */
export function locate(itemId: string): Pos | undefined {
  const lessonId = itemId.split('.')[0]
  const secs = LESSONS[lessonId]?.sections ?? []
  for (let si = 0; si < secs.length; si++) {
    const ii = secs[si].items.findIndex((it) => (it as { id?: string }).id === itemId)
    if (ii >= 0) return { lessonId, si, ii }
  }
}

type Mistakes = {
  items: Record<string, MistakeRef>
  add: (r: Pos) => void
  remove: (r: Pos) => void
  /** From the backend: questions in state «wrong» (add) or no longer wrong (remove). */
  syncIds: (wrong: { itemId: string; at: number }[], fixed: string[]) => void
}

export const useMistakes = create<Mistakes>()(
  persist(
    (set) => ({
      items: {},
      add: (r) =>
        set((s) => {
          const itemId = idAt(r)
          const items = { ...s.items }
          delete items[posKey(r)]
          items[itemId ?? posKey(r)] = { lessonId: r.lessonId, si: r.si, ii: r.ii, itemId, at: Date.now() }
          return { items }
        }),
      remove: (r) =>
        set((s) => {
          const keys = [mistakeKey(r), posKey(r)].filter((k) => s.items[k])
          if (!keys.length) return s
          const items = { ...s.items }
          for (const k of keys) delete items[k]
          return { items }
        }),
      syncIds: (wrong, fixed) =>
        set((s) => {
          const items = { ...s.items }
          for (const w of wrong) {
            const p = locate(w.itemId)
            if (p && !items[w.itemId]) items[w.itemId] = { ...p, itemId: w.itemId, at: w.at }
          }
          for (const id of fixed) delete items[id]
          return { items }
        }),
    }),
    { name: 'zedni:mistakes' },
  ),
)

/** Downloaded lessons arrived: move mistakes saved by position to their question id. */
export function migrateMistakeKeys(lessonIds: string[]) {
  const lids = new Set(lessonIds)
  const cur = useMistakes.getState().items
  let next: Record<string, MistakeRef> | undefined
  for (const [k, m] of Object.entries(cur)) {
    if (m.itemId || !lids.has(m.lessonId)) continue
    const id = idAt(m)
    if (!id) continue
    next ??= { ...cur }
    delete next[k]
    next[id] ??= { ...m, itemId: id }
  }
  if (next) useMistakes.setState({ items: next })
}

/**
 * أخطاء درس (أو كل الدروس) بترتيب الكتاب: القسم ثم البند.
 * Mistakes with an id get their current place; one whose question was deleted from loaded content is left out.
 */
export const sortedMistakes = (items: Record<string, MistakeRef>, lessonId?: string) =>
  Object.values(items)
    .filter((m) => !lessonId || m.lessonId === lessonId)
    .flatMap((m) => {
      if (!m.itemId || !LESSONS[m.lessonId]) return [m]
      const p = locate(m.itemId)
      return p ? [{ ...m, ...p }] : []
    })
    .sort((a, b) => a.lessonId.localeCompare(b.lessonId) || a.si - b.si || a.ii - b.ii)
