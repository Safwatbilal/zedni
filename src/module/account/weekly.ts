import { LESSONS } from '@/module/lesson/content'
import { lessonDone, MATH_LESSON_IDS } from '@/module/home/progress'
import { sectionKey } from '@/module/lesson/progress'

type Sections = Record<string, { score: number; max: number; at?: number } | undefined>

const WEEK = 7 * 86_400_000

/** أرقام آخر 7 أيام للتقرير الأسبوعي: أيام الدراسة، الأقسام، معدّل الدرجة، الدروس المنتهية */
export function weekStats(sections: Sections, mistakes: number) {
  const since = Date.now() - WEEK
  const week = Object.values(sections).filter((s): s is NonNullable<typeof s> => !!s?.at && s.at >= since)
  const days = new Set(week.map((s) => new Date(s.at!).toDateString())).size
  const score = week.reduce((a, s) => a + s.score, 0)
  const max = week.reduce((a, s) => a + s.max, 0)
  const lessons = MATH_LESSON_IDS.filter((id) => lessonDone(id, sections)).length
  const lessonsWeek = MATH_LESSON_IDS.filter(
    (id) => lessonDone(id, sections) && LESSONS[id].sections.some((_, i) => (sections[sectionKey(id, i)]?.at ?? 0) >= since),
  ).length
  return { days, sections: week.length, pct: max ? Math.round((score / max) * 100) : 0, lessons, lessonsWeek, total: MATH_LESSON_IDS.length, mistakes }
}
