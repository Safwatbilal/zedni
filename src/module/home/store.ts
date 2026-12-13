import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Grade } from '@/module/auth/types'
import { UNLOCK_ALL } from '@/lib/test-mode'
import { FREE_LESSON, SUBJECTS_BY_GRADE, subjectOfLesson, type BookId, type SubjectId } from './data'

// اختيارات الطالب: الصف (بالرئيسية) والكتاب (بصفحة المادة)، والمواد المشترك فيها، محفوظين بالجهاز.
// لما يجي الباك إند، الصف والاشتراكات بيجوا من حساب الطالب.

type HomeStore = {
  grade: Grade
  book: BookId
  owned: Partial<Record<Grade, SubjectId[]>>
  /** مشتريات الطالب: كل تفعيل كود = إيصال (شو اشترى، بكم، إيمتى، على أي جهاز) */
  purchases: Purchase[]
  setGrade: (grade: Grade) => void
  setBook: (book: BookId) => void
  /** بيفتح المواد بعد ما يتفعّل كود الاشتراك (module/subscribe) */
  subscribe: (p: Omit<Purchase, 'at' | 'grade'>) => void
}

export type Purchase = {
  at: number
  grade: Grade
  subjects: SubjectId[]
  /** باقة كل المواد؟ */
  bundle: boolean
  price: number
  /** كود التفعيل (بيستعمل مرة وحدة) */
  code: string
  /** الجهاز اللي انفعّل عليه الكود */
  device: string
}

export const useHomeStore = create<HomeStore>()(
  persist(
    (set) => ({
      grade: 'ninth',
      book: 'algebra',
      owned: {},
      purchases: [],
      setGrade: (grade) => set({ grade }),
      setBook: (book) => set({ book }),
      subscribe: (p) =>
        set((s) => ({
          owned: { ...s.owned, [s.grade]: [...new Set([...(s.owned[s.grade] ?? []), ...p.subjects])] },
          purchases: [{ ...p, at: Date.now(), grade: s.grade }, ...s.purchases],
        })),
    }),
    { name: 'miras:home', version: 4, migrate: (old) => ({ ...(old as object), owned: {}, purchases: [] }) as never },
  ),
)

/** مواد الصف الحالي اللي الطالب مشترك فيها */
export const useOwned = (): SubjectId[] => {
  const grade = useHomeStore((s) => s.grade)
  const owned = useHomeStore((s) => s.owned[s.grade])
  // VITE_UNLOCK_ALL: كأنو مشترك بكل مواد الصف
  return UNLOCK_ALL ? SUBJECTS_BY_GRADE[grade].map((x) => x.id) : (owned ?? [])
}

/** بيقدر يفتح الدرس؟ المشترك بمادة الدرس كل دروسها، وغير المشترك الدرس المجاني بس */
export const useCanOpenLesson = () => {
  const owned = useHomeStore((s) => (s.grade === 'ninth' ? s.owned.ninth : undefined))
  return (id: string) => {
    const subject = subjectOfLesson(id)
    return UNLOCK_ALL || !!owned?.includes(subject) || id === FREE_LESSON[subject]
  }
}
