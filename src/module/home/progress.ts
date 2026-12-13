import { LESSONS } from '@/module/lesson/content'
import { sectionKey } from '@/module/lesson/progress'
import { MATH_BOOKS, UNIT_LESSONS } from './data'

type Sections = Record<string, unknown>

/** كل دروس الرياضيات الجاهزة بترتيب الكتاب (الجبر ثم الهندسة، و«تمرينات ومسائل» بآخر كل وحدة) */
export const MATH_LESSON_IDS: string[] = Object.values(UNIT_LESSONS)
  .flatMap((u) => [...u.lessons.map((l) => l.id), u.exercisesId])
  .filter((id): id is string => !!id && !!LESSONS[id])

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
