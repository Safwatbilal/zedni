import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// أخطاء الطالب، محفوظة بالجهاز (لحد ما يجي الباك إند).
// البند اللي ما انحل صح بأول مرة ما بيرجع بآخر القسم: بينحفظ هون، والطالب بيرجعله
// من «أخطاء هذا الدرس» جوّا الدرس، أو من تبويب «صحّح الأخطاء» لكل الدروس.
// أول ما ينحل صح (بأي مكان) بينشال.

export type MistakeRef = { lessonId: string; si: number; ii: number; at: number }

export const mistakeKey = (r: Pick<MistakeRef, 'lessonId' | 'si' | 'ii'>) => `${r.lessonId}:${r.si}:${r.ii}`

type Mistakes = {
  items: Record<string, MistakeRef>
  add: (r: Omit<MistakeRef, 'at'>) => void
  remove: (r: Omit<MistakeRef, 'at'>) => void
}

export const useMistakes = create<Mistakes>()(
  persist(
    (set) => ({
      items: {},
      add: (r) => set((s) => ({ items: { ...s.items, [mistakeKey(r)]: { ...r, at: Date.now() } } })),
      remove: (r) =>
        set((s) => {
          const k = mistakeKey(r)
          if (!s.items[k]) return s
          const items = { ...s.items }
          delete items[k]
          return { items }
        }),
    }),
    { name: 'miras:mistakes' },
  ),
)

/** أخطاء درس (أو كل الدروس) بترتيب الكتاب: القسم ثم البند */
export const sortedMistakes = (items: Record<string, MistakeRef>, lessonId?: string) =>
  Object.values(items)
    .filter((m) => !lessonId || m.lessonId === lessonId)
    .sort((a, b) => a.lessonId.localeCompare(b.lessonId) || a.si - b.si || a.ii - b.ii)
