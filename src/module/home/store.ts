import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Grade } from '@/module/auth/types'
import { UNLOCK_ALL } from '@/lib/test-mode'
import { lessonFlags } from '@/module/content/flags'
import { FREE_LESSON, SUBJECTS_BY_GRADE, subjectOfLesson, type BookId, type SubjectId } from './data'

// اختيارات الطالب: الصف (بالرئيسية) والكتاب (بصفحة المادة)، محفوظين بالجهاز.
// The subscriptions come from the server (GET /subscriptions/, module/subscribe/subscriptions.ts) and are
// kept here too, so the app knows what is open offline and at once on launch.

type HomeStore = {
  grade: Grade
  book: BookId
  /** Selected tab per two-part subject (SUBJECT_TABS), index */
  tab: Partial<Record<SubjectId, number>>
  /** Subjects open per grade, worked out from `subscriptions` */
  owned: Partial<Record<Grade, SubjectId[]>>
  /** The student's running subscriptions, as the server last sent them */
  subscriptions: Subscription[]
  setGrade: (grade: Grade) => void
  setBook: (book: BookId) => void
  setTab: (subject: SubjectId, tab: number) => void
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
      tab: {},
      owned: {},
      subscriptions: [],
      setGrade: (grade) => set({ grade }),
      setBook: (book) => set({ book }),
      setTab: (subject, tab) => set((st) => ({ tab: { ...st.tab, [subject]: tab } })),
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

/** Subscriptions still running now. Checked on every read, so a subscription that ends while the app is open
 * (or offline, with the subject downloaded) locks its lessons at once (backend plan §4.4). */
const runningSubjects = (subs: Subscription[], grade: Grade): SubjectId[] => {
  const now = Date.now()
  return [...new Set(subs.filter((s) => s.grade === grade && (!s.expiresAt || Date.parse(s.expiresAt) > now)).map((s) => s.subject))]
}

/** مواد الصف الحالي اللي الطالب مشترك فيها */
export const useOwned = (): SubjectId[] => {
  const grade = useHomeStore((s) => s.grade)
  const subs = useHomeStore((s) => s.subscriptions)
  // VITE_UNLOCK_ALL: كأنو مشترك بكل مواد الصف
  return UNLOCK_ALL ? SUBJECTS_BY_GRADE[grade].map((x) => x.id) : runningSubjects(subs, grade)
}

/**
 * بيقدر يفتح الدرس؟ المشترك بمادة الدرس كل دروسها، وغير المشترك الدرس المجاني بس.
 * For a backend subject the backend's flags win: `locked` never opens (no sections were sent), `free` always does.
 */
export const useCanOpenLesson = () => {
  const subs = useHomeStore((s) => s.subscriptions)
  return (id: string) => {
    const flags = lessonFlags[id]
    if (flags?.locked) return false
    if (flags?.free) return true
    const subject = subjectOfLesson(id)
    return UNLOCK_ALL || runningSubjects(subs, 'ninth').includes(subject) || id === FREE_LESSON[subject]
  }
}

/** The free lesson of a subject: the backend's `free` flag when its content is loaded, otherwise the built-in one. */
export const isFreeLesson = (subject: SubjectId, id: string | undefined) => {
  if (!id) return false
  const flags = lessonFlags[id]
  return flags ? flags.free : id === FREE_LESSON[subject]
}
