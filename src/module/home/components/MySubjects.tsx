import { Link } from 'react-router-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import { useProgress } from '@/module/lesson/progress'
import { READY_SUBJECTS, SUBJECTS_BY_GRADE } from '../data'
import { InfoButton } from './SubjectInfo'
import { lessonDone, subjectLessonIds } from '../progress'
import { useHomeStore, useOwned } from '../store'

// موادّي: المواد المشترك فيها، كل وحدة بسطر مع تقدّم الطالب فيها
export default function MySubjects() {
  const t = useT()
  const grade = useHomeStore((s) => s.grade)
  const sections = useProgress((s) => s.sections)
  const mine = useOwned()
  const owned = SUBJECTS_BY_GRADE[grade].filter((s) => mine.includes(s.id))
  if (!owned.length) return null

  return (
    <section className="px-4 pt-7">
      <h2 className="mb-3 text-[17px] font-black">{t('home.mySubjects')}</h2>
      <ul className="flex flex-col gap-3">
        {owned.map((s) => {
          // المادة اللي لسا ما إلها دروس: «قريباً» بدل شريط «0 من 0»
          const ready = !!READY_SUBJECTS[grade]?.includes(s.id)
          const ids = ready ? subjectLessonIds(s.id) : []
          const done = ids.filter((id) => lessonDone(id, sections)).length
          const pct = ids.length ? Math.round((done / ids.length) * 100) : 0
          return (
            <li key={s.id} className="flex items-center gap-1 rounded-2xl bg-card p-3 pe-1.5 shadow-sheet-card">
              <Link to={`/subject/${s.id}`} className="flex min-w-0 flex-1 items-center gap-3 transition active:scale-[0.98]">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-soft ring-1 ring-soft-edge text-primary">
                  <IconRenderer name={s.icon} width={26} height={26} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="truncate text-base font-black">{t(`subjects.${s.id}`)}</span>
                    {ready && (
                      <span dir="ltr" className="text-sm font-black text-primary">
                        {pct}%
                      </span>
                    )}
                  </span>
                  {ready ? (
                    <>
                      <span className="mt-1.5 block h-2 overflow-hidden rounded-full bg-sheet-card">
                        <span className="block h-full rounded-full bg-primary transition-[width] duration-700" style={{ width: `${pct}%` }} />
                      </span>
                      <span className="mt-1 block text-xs text-ink-3">{t('home.lessonsDone', { done, total: ids.length })}</span>
                    </>
                  ) : (
                    <span className="mt-1 block text-xs text-ink-3">{t('home.soon')}</span>
                  )}
                </span>
              </Link>
              <InfoButton id={s.id} />
            </li>
          )
        })}
      </ul>
    </section>
  )
}
