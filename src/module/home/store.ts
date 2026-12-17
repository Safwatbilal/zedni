import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Grade } from '@/module/auth/types'
import { UNLOCK_ALL } from '@/lib/test-mode'
import { FREE_LESSON, SUBJECTS_BY_GRADE, subjectOfLesson, type BookId, type SubjectId } from './data'

// اختيارات الطالب: الصف (بالرئيسية) والكتاب (بصفحة المادة)، محفوظين بالجهاز.
// The subscriptions come from the server (GET /subscriptions/, module/subscribe/subscriptions.ts) and are
// kept here too, so the app knows what is open offline and at once on launch.

type HomeStore = {
  grade: Grade
  book: BookId
  /** Subjects open per grade, worked out from `subscriptions` */
  owned: Partial<Record<Grade, SubjectId[]>>
  /** The student's running subscriptions, as the server last sent them */
  subscriptions: Subscription[]
  setGrade: (grade: Grade) => void
  setBook: (book: BookId) => void
  /** Replaces the subscriptions with the server's list (launch, sign-in, after activating a code) */
  setSubscriptions: (list: Subscription[]) => void
}

/** One subject the student subscribed to, until `expiresAt` (the grade's season end; null = no end) */
export type Subscription = {
  subject: SubjectId
  grade: Grade
  startsAt: string
  expiresAt: string | null
}

export const useHomeStore = create<HomeStore>()(
  persist(
    (set) => ({
      grade: 'ninth',
      book: 'algebra',
      owned: {},
      subscriptions: [],
      setGrade: (grade) => set({ grade }),
      setBook: (book) => set({ book }),
      setSubscriptions: (list) => {
        // An ended one can still be in a saved list: it no longer opens anything
        const now = Date.now()
        const live = list.filter((s) => !s.expiresAt || Date.parse(s.expiresAt) > now)
        const owned: Partial<Record<Grade, SubjectId[]>> = {}
        for (const s of live) owned[s.grade] = [...new Set([...(owned[s.grade] ?? []), s.subject])]
        set({ subscriptions: live, owned })
      },
    }),
    // v5: subscriptions moved to the server; the old local receipts and unlocks are dropped
    { name: 'zedni:home', version: 5, migrate: (old) => ({ ...(old as object), owned: {}, subscriptions: [], purchases: undefined }) as never },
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
