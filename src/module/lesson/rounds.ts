import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// «تدريب» قسم بجولات من 10 أسئلة: وين وصل الطالب بكل قسم، ودرجاته من أول المرور الحالي.
// المفتاح: `lesson:${lessonId}:${q}` أو `scope:${units}:${q}`

export const ROUND = 10

type Pass = { at: number; score: number; max: number }

export const useRounds = create<{
  by: Record<string, Pass>
  /** خلصت جولة: بيتقدّم الموقع، ولو وصل لآخر الأسئلة بيرجع للأول (مرور جديد). بيرجّع المرور لو خلص */
  advance: (key: string, total: number, score: number, max: number) => Pass | null
}>()(
  persist(
    (set, get) => ({
      by: {},
      advance: (key, total, score, max) => {
        const cur = get().by[key] ?? { at: 0, score: 0, max: 0 }
        const next = { at: cur.at + ROUND, score: cur.score + score, max: cur.max + max }
        const finished = next.at >= total
        set((s) => ({ by: { ...s.by, [key]: finished ? { at: 0, score: 0, max: 0 } : next } }))
        return finished ? next : null
      },
    }),
    { name: 'zedni:rounds' },
  ),
)
