import { LESSONS } from '@/module/lesson/content'
import { sectionKey } from '@/module/lesson/progress'
import { REVIEW_DAYS } from './data'
import { lessonDone, MATH_LESSON_IDS } from './progress'

type Sections = Record<string, { at?: number } | undefined>

const DAY = 86_400_000
const startOfDay = (t = Date.now()) => new Date(new Date(t).toDateString()).getTime()

/** كم يوم باقي للفحص (من اليوم) */
export const daysUntil = (date: string) => Math.max(0, Math.ceil((new Date(date).getTime() - startOfDay()) / DAY))

/** آخر وقت خلص فيه قسم من الدرس */
const lessonFinishedAt = (id: string, sections: Sections) =>
  Math.max(0, ...LESSONS[id].sections.map((_, i) => sections[sectionKey(id, i)]?.at ?? 0))

/**
 * خطة اليوم: الدروس الباقية مقسومة على الأيام قبل فترة النماذج (آخر REVIEW_DAYS يوم).
 * بترجّع دروس اليوم: اللي خلصوا اليوم (مع done) + الجايين بالترتيب لحد ما يكمل العدد.
 */
export function todayPlan(sections: Sections, daysLeft: number) {
  const doneToday = MATH_LESSON_IDS.filter((id) => lessonDone(id, sections) && lessonFinishedAt(id, sections) >= startOfDay())
  const remaining = MATH_LESSON_IDS.filter((id) => !lessonDone(id, sections))
  const studyDays = Math.max(1, daysLeft - REVIEW_DAYS)
  const perDay = Math.max(1, Math.ceil((remaining.length + doneToday.length) / studyDays))
  const next = remaining.slice(0, Math.max(0, perDay - doneToday.length))
  return {
    perDay,
    remaining: remaining.length,
    items: [...doneToday.map((id) => ({ id, done: true })), ...next.map((id) => ({ id, done: false }))],
  }
}
