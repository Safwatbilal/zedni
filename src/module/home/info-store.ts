import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { SubjectId } from './data'

// لوحة «معلومات المادة» (زر ⓘ): بتنفتح من برّا (سطر المادة بالرئيسية) ومن جوّا (هيدر صفحة المادة).
// seen: المواد اللي شاف الطالب معلوماتها. قبلها زر ⓘ بينبض، وأول دخلة على المادة بتفتح اللوحة لحالها.
export const useSubjectInfo = create<{ id: SubjectId | null; seen: SubjectId[]; show: (id: SubjectId) => void; close: () => void }>()(
  persist(
    (set) => ({
      id: null,
      seen: [],
      show: (id) => set((s) => ({ id, seen: s.seen.includes(id) ? s.seen : [...s.seen, id] })),
      close: () => set({ id: null }),
    }),
    { name: 'miras:subject-info', partialize: (s) => ({ seen: s.seen }) },
  ),
)
