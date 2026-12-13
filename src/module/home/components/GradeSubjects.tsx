import { Link } from 'react-router-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import { READY_SUBJECTS, SUBJECT_PRICE, SUBJECTS_BY_GRADE } from '../data'
import { useHomeStore, useOwned } from '../store'
import { InfoButton } from './SubjectInfo'
import { cn } from '@/lib/utils'

// مواد الصف اللي الطالب ما اشترك فيها: سعر كل مادة، و«أول درس مجاني» للجاهزة أو «قريباً».
// الكبسة بتفتح صفحة تعريف المادة (شو فيها وكيف بتمشي) قبل الاشتراك.
export default function GradeSubjects() {
  const t = useT()
  const grade = useHomeStore((s) => s.grade)
  const owned = useOwned()
  const ready = READY_SUBJECTS[grade] ?? []
  const rest = SUBJECTS_BY_GRADE[grade].filter((s) => !owned.includes(s.id))
  if (!rest.length) return null

  return (
    <section className="px-4 pt-7">
      <h2 className="mb-3 text-[17px] font-black">{t(owned.length ? 'home.moreSubjects' : 'home.gradeSubjects')}</h2>
      <ul className="overflow-hidden rounded-2xl bg-card shadow-sheet-card">
        {rest.map((s, i) => {
          const isReady = ready.includes(s.id)
          return (
            <li key={s.id} className={cn('flex items-center pe-1.5', i && 'border-t border-rule/50')}>
              <Link to={`/subject/${s.id}`} className="flex min-h-[68px] min-w-0 flex-1 items-center gap-3 py-2.5 ps-3 transition active:bg-ink/5">
                <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${isReady ? 'bg-soft ring-1 ring-soft-edge text-primary' : 'bg-surface text-primary'}`}>
                  <IconRenderer name={s.icon} width={24} height={24} />
                </span>
                <span className="min-w-0 flex-1 leading-tight">
                  <span className="block truncate text-[15px] font-bold">{t(`subjects.${s.id}`)}</span>
                  <span className="mt-1 block text-xs text-ink-3">{t('home.price', { price: SUBJECT_PRICE })}</span>
                </span>
                {isReady ? (
                  <span className="shrink-0 rounded-full bg-soft ring-1 ring-soft-edge px-3 py-1 text-xs font-black text-primary">{t('home.freeChip')}</span>
                ) : (
                  <span className="flex shrink-0 items-center gap-1 rounded-full bg-surface px-2.5 py-1 text-xs font-bold text-ink-3">
                    <IconRenderer name="clock_outlined" width={14} height={14} />
                    {t('home.soonChip')}
                  </span>
                )}
              </Link>
              <InfoButton id={s.id} />
            </li>
          )
        })}
      </ul>
    </section>
  )
}
