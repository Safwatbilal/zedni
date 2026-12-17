import { LESSONS } from '@/module/lesson/content'
import { sectionKey } from '@/module/lesson/progress'
import { MATH_BOOKS, subjectOfLesson, UNIT_LESSONS, type SubjectId } from './data'

type Sections = Record<string, unknown>

/** كل دروس الرياضيات الجاهزة بترتيب الكتاب (الجبر ثم الهندسة، و«تمرينات ومسائل» بآخر كل وحدة) */
export const MATH_LESSON_IDS: string[] = Object.values(UNIT_LESSONS)
  .flatMap((u) => [...u.lessons.map((l) => l.id), u.exercisesId])
  .filter((id): id is string => !!id && !!LESSONS[id])

/** دروس المادة الجاهزة (الرياضيات بترتيب الكتاب، والعلوم والدينية من رقم الدرس) */
export function subjectLessonIds(sid: SubjectId): string[] {
  if (sid === 'math') return MATH_LESSON_IDS
  return Object.keys(LESSONS).filter((id) => subjectOfLesson(id) === sid)
}

/** Item kinds counted as exercises (worked, multi-step solving); every other item counts as a question. */
const EXERCISE_KINDS = new Set(['exercise', 'plot', 'pick', 'interval'])
const countsCache = new Map<SubjectId, { questions: number; exercises: number }>()

/** How many questions and exercises a subject's ready lessons hold (content is static, so worked out once). */
export function subjectCounts(sid: SubjectId) {
  let c = countsCache.get(sid)
  if (!c) {
    c = { questions: 0, exercises: 0 }
    for (const id of subjectLessonIds(sid))
      for (const sec of LESSONS[id].sections)
        for (const item of sec.items) EXERCISE_KINDS.has(item.kind) ? c.exercises++ : c.questions++
    countsCache.set(sid, c)
  }
  return c
}

/** الدرس بيخلص لما كل أقسامه تخلص */
export const lessonDone = (id: string, sections: Sections) =>
  LESSONS[id].sections.every((_, i) => sections[sectionKey(id, i)])

/** الدرس اللي لازم يكمّل فيه الطالب: آخر درس تدرّب فيه إذا لسا ما خلص، وإلا أول درس بعده ما خلص */
export function nextLesson(last: string | undefined, sections: Sections, canOpen: (id: string) => boolean = () => true): string | undefined {
  const from = last ? Math.max(MATH_LESSON_IDS.indexOf(last), 0) : 0
  const order = [...MATH_LESSON_IDS.slice(from), ...MATH_LESSON_IDS.slice(0, from)]
  return order.find((id) => canOpen(id) && !lessonDone(id, sections))
}

/** وين الدرس بالكتاب: الكتاب والوحدة */
export function lessonPlace(id: string) {
  for (const [key, u] of Object.entries(UNIT_LESSONS)) {
    if (u.exercisesId === id || u.lessons.some((l) => l.id === id)) {
      const [bookId, n] = key.split('-')
      return { book: MATH_BOOKS.find((b) => b.id === bookId)!, unit: Number(n) }
    }
  }
}
