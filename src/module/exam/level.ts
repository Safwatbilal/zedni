import { EXAM_TOTAL } from './build'
import { useExamAttempts } from './store'
import { MATH_BOOKS, UNIT_LESSONS } from '@/module/home/data'
import { LESSONS } from '@/module/lesson/content'
import { useMistakes } from '@/module/lesson/mistakes'
import { lessonOfKey, useProgress } from '@/module/lesson/progress'

// «مستواي» بالرياضيات (لصفحة المادة ولتبويب «مستواي»):
//   الدرجة المتوقعة من 600 = معدّل آخر 3 امتحانات (نموذج أو دورة كاملة)
//   إتقان كل درس = درجات أقسامه + درجات أسئلة الامتحانات اللي بتختبره، والوحدة = مجموع دروسها
//   الدروس الضعيفة: أقل من 60%
export const WEAK = 0.6

export function useMathLevel() {
  const attempts = useExamAttempts((s) => s.attempts)
  const sections = useProgress((s) => s.sections)
  const mistakes = useMistakes((s) => s.items)

  const per = new Map<string, { got: number; max: number }>()
  const bump = (id: string, got: number, max: number) => {
    if (!LESSONS[id]) return
    const l = per.get(id) ?? { got: 0, max: 0 }
    per.set(id, { got: l.got + got, max: l.max + max })
  }
  for (const [k, s] of Object.entries(sections)) bump(lessonOfKey(k), s.score, s.max)
  for (const a of attempts) for (const l of a.lessons) bump(l.id, l.got, l.max)
  const pctOf = (id: string) => {
    const l = per.get(id)
    return l && l.max > 0 ? l.got / l.max : undefined
  }

  const last = attempts.slice(0, 3)
  const predicted = last.length ? Math.round(last.reduce((s, a) => s + (a.total / a.max) * EXAM_TOTAL, 0) / last.length) : undefined

  const units = MATH_BOOKS.flatMap((b) =>
    b.units.map((u) => {
      const ref = UNIT_LESSONS[`${b.id}-${u.n}`]
      const ids = [...(ref?.lessons.map((l) => l.id).filter((x): x is string => !!x) ?? []), ...(ref?.exercisesId ? [ref.exercisesId] : [])]
      const got = ids.reduce((s, id) => s + (per.get(id)?.got ?? 0), 0)
      const max = ids.reduce((s, id) => s + (per.get(id)?.max ?? 0), 0)
      return { key: `${b.id}-${u.n}`, book: b.title, n: u.n, title: u.title, pct: max ? got / max : undefined }
    }),
  )

  const weak = [...per.keys()].filter((id) => (pctOf(id) ?? 1) < WEAK).sort((a, b) => (pctOf(a) ?? 0) - (pctOf(b) ?? 0))

  return { predicted, lastCount: last.length, units, weak, pctOf, hasData: per.size > 0, mistakesCount: Object.keys(mistakes).length }
}
