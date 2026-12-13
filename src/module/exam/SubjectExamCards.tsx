import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import type { iconName } from '@/assets/icons/iconRenderer/types'
import { useT } from '@/lib/i18n'
import { useOwned } from '@/module/home/store'
import { useSubscribeSheet } from '@/module/subscribe/store'
import { EXAM_MINUTES, EXAM_TOTAL } from './build'
import { useMathLevel } from './level'
import { PAPERS } from './papers'

// تحت وحدات الرياضيات بصفحة المادة: النموذج الامتحاني، الدورات كاملة، ومستواي.
// قبل الاشتراك: الكبس بيفتح لوحة الاشتراك.
// وتحتها «القوانين»: دليل الهندسة وقوانين المساحات والحجوم، مفتوحين للكل (مرجع).
export default function SubjectExamCards() {
  const t = useT()
  const owned = useOwned().includes('math')
  const showSubscribe = useSubscribeSheet((s) => s.show)
  const { predicted } = useMathLevel()

  const cards: { to: string; icon: iconName; title: string; hint: string; tone: string }[] = [
    { to: '/exams/run', icon: 'test_outlined', title: t('exam.title'), hint: t('exam.cardHint', { minutes: EXAM_MINUTES, total: EXAM_TOTAL }), tone: 'bg-soft text-ink ring-1 ring-soft-edge' },
    { to: '/subject/math/exams', icon: 'history_outlined', title: t('exam.papers'), hint: t('exam.papersCount', { n: PAPERS.length }), tone: 'bg-soft ring-1 ring-soft-edge text-ink' },
    {
      to: '/subject/math/level',
      icon: 'level_outlined',
      title: t('level.title'),
      hint: predicted !== undefined ? t('level.predictedShort', { n: predicted, total: EXAM_TOTAL }) : t('level.cardHint'),
      tone: 'bg-sheet-card text-ink',
    },
  ]

  return (
    <section className="pt-6">
      <h3 className="mb-3 text-[17px] font-black">{t('exam.sectionTitle')}</h3>
      <ul className="flex flex-col gap-2.5">
        {cards.map((c) => {
          const inner = (
            <>
              <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${c.tone.includes('text-white') ? 'bg-white/15' : 'bg-soft ring-1 ring-soft-edge text-primary'}`}>
                <IconRenderer name={owned ? c.icon : 'lock_outlined'} width={24} height={24} />
              </span>
              <span className="min-w-0 flex-1 text-start leading-tight">
                <span className="block text-[16px] font-black">{c.title}</span>
                <span className="mt-1 block text-[13px] opacity-80">{c.hint}</span>
              </span>
              <IconRenderer name="arrow_left_outlined" width={18} height={18} className="shrink-0 opacity-70" />
            </>
          )
          const cls = `flex w-full items-center gap-3 rounded-2xl p-3.5 shadow-sheet-card active:scale-[0.98] ${c.tone}`
          return (
            <li key={c.to}>
              {owned ? (
                <Link to={c.to} className={cls}>
                  {inner}
                </Link>
              ) : (
                <button type="button" onClick={() => showSubscribe({ subjects: ['math'] })} className={cls}>
                  {inner}
                </button>
              )}
            </li>
          )
        })}
      </ul>

      <h3 className="mt-6 mb-3 text-[17px] font-black">{t('formulas.sectionTitle')}</h3>
      <ul className="grid grid-cols-2 gap-2.5">
        {(
          [
            { to: '/subject/math/guide', icon: 'compass_outlined', title: t('formulas.guideTitle'), hint: t('formulas.guideHint') },
            { to: '/subject/math/formulas', icon: 'cube_outlined', title: t('formulas.solidsTitle'), hint: t('formulas.solidsHint') },
          ] as { to: string; icon: iconName; title: string; hint: string }[]
        ).map((c) => (
          <li key={c.to}>
            <Link to={c.to} className={cn('flex h-full flex-col gap-2 rounded-2xl bg-card p-3.5 text-ink shadow-sheet-card active:scale-[0.98]')}>
              <span className="grid size-11 place-items-center rounded-xl bg-soft ring-1 ring-soft-edge text-primary">
                <IconRenderer name={c.icon} width={24} height={24} />
              </span>
              <span className="text-[15px] leading-tight font-black">{c.title}</span>
              <span className="text-[12px] leading-snug text-ink-3">{c.hint}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
