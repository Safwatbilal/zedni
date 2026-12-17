import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import { usePricing } from '@/module/subscribe/pricing'
import { READY_SUBJECTS, SUBJECTS_BY_GRADE } from '../data'
import { useHomeStore, useOwned } from '../store'
import SubjectCard, { PriceBadge } from './SubjectCard'

// The grade's subjects the student doesn't have: same card as "My subjects", with the price
// in a bordered badge (a discount shows the new price and the old one struck, no percent), and "first lesson free" or "soon".
// Tapping opens the subject's intro page before subscribing.
export default function GradeSubjects() {
  const t = useT()
  const grade = useHomeStore((s) => s.grade)
  const owned = useOwned()
  const pricing = usePricing(grade)
  const ready = READY_SUBJECTS[grade] ?? []
  const rest = SUBJECTS_BY_GRADE[grade].filter((s) => !owned.includes(s.id))
  if (!rest.length) return null

  return (
    <section className="px-4 pt-7 md:px-6 md:pt-9">
      <h2 className="mb-3 text-[17px] font-black">{t(owned.length ? 'home.moreSubjects' : 'home.gradeSubjects')}</h2>
      <ul className="flex flex-col gap-3 md:grid md:grid-cols-2 md:gap-4 lg:grid-cols-3">
        {rest.map((s, i) => {
          const isReady = ready.includes(s.id)
          return (
            <SubjectCard key={s.id} id={s.id} ready={isReady} seed={i}>
              <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <PriceBadge line={pricing.subject(s.id)} />
                {isReady ? (
                  <span className="rounded-full bg-card px-2 py-0.5 text-[11px] font-black text-primary">{t('home.freeChip')}</span>
                ) : (
                  <span className="flex items-center gap-1 rounded-full bg-sheet-card px-2 py-0.5 text-[11px] font-bold text-ink-3">
                    <IconRenderer name="clock_outlined" width={12} height={12} />
                    {t('home.soonChip')}
                  </span>
                )}
              </span>
            </SubjectCard>
          )
        })}
      </ul>
    </section>
  )
}

