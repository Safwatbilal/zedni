import { useT } from '@/lib/i18n'
import { useProgress } from '@/module/lesson/progress'
import { READY_SUBJECTS, SUBJECTS_BY_GRADE } from '../data'
import { lessonDone, subjectLessonIds } from '../progress'
import { useHomeStore, useOwned } from '../store'
import SubjectCard from './SubjectCard'

// My subjects: the ones the student has, one card under the other, each with its progress.
export default function MySubjects() {
  const t = useT()
  const grade = useHomeStore((s) => s.grade)
  const sections = useProgress((s) => s.sections)
  const mine = useOwned()
  const owned = SUBJECTS_BY_GRADE[grade].filter((s) => mine.includes(s.id))
  if (!owned.length) return null

  return (
    <section className="px-4 pt-7 md:px-6 md:pt-9">
      <h2 className="mb-3 text-[17px] font-black">{t('home.mySubjects')}</h2>
      <ul className="flex flex-col gap-3 md:grid md:grid-cols-2 md:gap-4 lg:grid-cols-3">
        {owned.map((s, i) => {
          const ready = !!READY_SUBJECTS[grade]?.includes(s.id)
          const ids = ready ? subjectLessonIds(s.id) : []
          const done = ids.filter((id) => lessonDone(id, sections)).length
          const pct = ids.length ? Math.round((done / ids.length) * 100) : 0
          return (
            <SubjectCard key={s.id} id={s.id} ready={ready} seed={i}>
              {ready ? (
                <span className="flex items-center gap-2.5">
                  <span className="block h-1.5 flex-1 overflow-hidden rounded-full bg-card">
                    <span className="block h-full rounded-full bg-primary transition-[width] duration-700" style={{ width: `${pct}%` }} />
                  </span>
                  <span className="shrink-0 text-[11px] text-ink-3">{t('home.lessonsShort', { done, total: ids.length })}</span>
                  <span dir="ltr" className="shrink-0 text-sm font-black text-primary">
                    {pct}%
                  </span>
                </span>
              ) : (
                <span className="text-xs text-ink-3">{t('home.soon')}</span>
              )}
            </SubjectCard>
          )
        })}
      </ul>
    </section>
  )
}
