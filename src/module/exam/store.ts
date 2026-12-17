import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// محاولات الامتحان (النموذج العشوائي أو دورة كاملة)، محفوظة بالجهاز (لحد ما يجي الباك إند)
//   parts: درجة كل جزء من الورقة ، lessons: كم جاب بكل درس (لـ «مستواي»)
export type Attempt = {
  at: number
  /** معرّف الورقة ('random' للنموذج العشوائي) */
  paper: string
  label: string
  total: number
  max: number
  seconds: number
  parts: { title: string; score: number; max: number }[]
  lessons: { id: string; got: number; max: number }[]
}

export const useExamAttempts = create<{ attempts: Attempt[]; add: (a: Attempt) => void }>()(
  persist((set) => ({ attempts: [], add: (a) => set((s) => ({ attempts: [a, ...s.attempts].slice(0, 50) })) }), {
    name: 'zedni:exams',
    version: 2,
    // الشكل القديم ما فيه تفاصيل الدروس: منبلّش من جديد
    migrate: () => ({ attempts: [] }),
  }),
)
