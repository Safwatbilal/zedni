import { Link } from 'react-router-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import type { iconName } from '@/assets/icons/iconRenderer/types'
import { useT } from '@/lib/i18n'
import { LESSONS } from '@/module/lesson/content'
import { paperSubject } from '@/module/lesson/paper-subjects'
import { FREE_LESSON, MATH_BOOKS, READY_SUBJECTS, type Subject } from '../data'
import { useSubscribeSheet } from '@/module/subscribe/store'
import { useHomeStore } from '../store'
import Price from '@/module/subscribe/Price'
import { usePricing } from '@/module/subscribe/pricing'

// شو فيها مادة الرياضيات (كل وحدة بالترجمة: home.intro.features.<key>.title / .text)
export const MATH_FEATURES: { key: string; icon: iconName }[] = [
  { key: 'book', icon: 'textbook_outlined' },
  { key: 'paper', icon: 'test_outlined' },
  { key: 'draw', icon: 'grid_view_outlined' },
  { key: 'explain', icon: 'magic_outlined' },
  { key: 'past', icon: 'history_outlined' },
  { key: 'level', icon: 'level_outlined' },
]
// طريقة الدراسة: نفسها لكل المواد
export const STEPS = ['open', 'answer', 'explain', 'fix'] as const

// صفحة تعريف المادة قبل الاشتراك: شو فيها، كيف بتمشي، أول درس مجاني، والسعر و«اشترك».
export default function SubjectIntro({ subject }: { subject: Subject }) {
  const t = useT()
  const grade = useHomeStore((s) => s.grade)
  const showSubscribe = useSubscribeSheet((s) => s.show)
  const pricing = usePricing(grade)
  const ready = !!READY_SUBJECTS[grade]?.includes(subject.id)
  const free = FREE_LESSON[subject.id]
  const freeLesson = ready && free ? LESSONS[free] : undefined
  const isMath = ready && subject.id === 'math'
  const ps = ready ? paperSubject(subject.id) : undefined
  const units = ps ? ps.units.length : MATH_BOOKS.reduce((n, b) => n + b.units.length, 0)
  const lessons = ps ? ps.units.reduce((n, u) => n + u.lessons, 0) : MATH_BOOKS.reduce((n, b) => n + b.units.reduce((m, u) => m + u.lessons, 0), 0)

  const buy = (
    <div className="flex items-center justify-between gap-3">
      <div className="leading-tight">
        <p className="text-xs text-ink-3">{t('home.intro.priceLabel')}</p>
        <Price line={pricing.subject(subject.id)} className="flex text-xl font-black" />
      </div>
      {ready && !pricing.forSale(subject.id) ? (
        // Its paper started: no longer sold
        <span className="flex h-11 shrink-0 items-center gap-1.5 rounded-full bg-sheet-card px-5 text-sm font-black text-ink-3">{t('subscribe.closedChip')}</span>
      ) : ready ? (
        <button
          type="button"
          onClick={() => showSubscribe({ subjects: [subject.id] })}
          className="h-12 shrink-0 rounded-full bg-primary px-7 text-base font-black text-primary-foreground shadow-[0_3px_0_#b8361d] active:translate-y-0.5 active:shadow-none"
        >
          {t('home.subscribe')}
        </button>
      ) : (
        <span className="flex h-11 shrink-0 items-center gap-1.5 rounded-full bg-sheet-card px-5 text-sm font-black text-ink-3">
          <IconRenderer name="clock_outlined" width={16} height={16} />
          {t('home.soonChip')}
        </span>
      )}
    </div>
  )

  return (
    <div className="px-4 pt-4">
      {/* بطاقة المادة: الاسم، أرقامها، والسعر */}
      <section className="relative rounded-3xl bg-card p-4 shadow-sheet-card">
        <span aria-hidden className="tape absolute -top-3 start-8 h-6 w-20 -rotate-[4deg]" />
        <div className="flex items-center gap-3">
          <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-soft ring-1 ring-soft-edge text-primary">
            <IconRenderer name={subject.icon} width={30} height={30} />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-bold text-primary">{t(`grades.${grade}`)}</p>
            <h2 className="text-xl leading-tight font-black">{t(`subjects.${subject.id}`)}</h2>
            <p className="mt-0.5 text-sm text-ink-3">
              {isMath || (!!ps && lessons > 0) ? t('home.intro.mathStats', { units, lessons }) : t('home.intro.soonText')}
            </p>
          </div>
        </div>
        <div className="mt-4 border-t border-rule/50 pt-4">{buy}</div>
      </section>

      {/* الدرس المجاني */}
      {freeLesson && (
        <Link
          to={`/lesson/${freeLesson.id}`}
          className="mt-4 flex items-center gap-3 rounded-2xl bg-soft p-3 ring-1 ring-primary/25 transition active:scale-[0.98]"
        >
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-soft ring-1 ring-soft-edge text-primary">
            <IconRenderer name="free_outlined" width={24} height={24} />
          </span>
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block text-xs font-bold text-primary">{t('home.intro.freeKicker')}</span>
            <span className="mt-0.5 block text-[15px] font-black">{freeLesson.title}</span>
          </span>
          <span className="flex shrink-0 items-center gap-1 text-sm font-black text-primary">
            {t('home.intro.tryIt')}
            <IconRenderer name="arrow_left_outlined" width={18} height={18} />
          </span>
        </Link>
      )}

      {isMath && <SubjectFeatures className="pt-7" />}
      <SubjectSteps className="pt-7" />

      {/* الاشتراك مرة تانية بآخر الصفحة */}
      <section className="mt-7 rounded-3xl bg-card p-4 shadow-sheet-card">{buy}</section>
    </div>
  )
}

/** ماذا تجد فيها؟ (الرياضيات): كروت ميزاتها */
export function SubjectFeatures({ className }: { className?: string }) {
  const t = useT()
  return (
    <section className={className}>
      <h3 className="mb-3 text-[17px] font-black">{t('home.intro.whatTitle')}</h3>
      <ul className="grid grid-cols-2 gap-3">
        {MATH_FEATURES.map((f) => (
          <li key={f.key} className="rounded-2xl bg-card p-3 shadow-sheet-card">
            <IconRenderer name={f.icon} width={26} height={26} className="text-primary" />
            <p className="mt-2 text-sm leading-tight font-black">{t(`home.intro.features.${f.key}.title`)}</p>
            <p className="mt-1 text-xs leading-snug text-ink-3">{t(`home.intro.features.${f.key}.text`)}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** كيف تدرس فيها؟ خطوات مرقّمة (نفسها لكل المواد) */
export function SubjectSteps({ className }: { className?: string }) {
  const t = useT()
  return (
    <section className={className}>
      <h3 className="mb-3 text-[17px] font-black">{t('home.intro.howTitle')}</h3>
      <ol className="relative flex flex-col gap-4">
        <span aria-hidden className="absolute start-[17px] top-4 bottom-4 w-0.5 bg-primary/20" />
        {STEPS.map((s, i) => (
          <li key={s} className="relative flex gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-sm font-black text-primary-foreground ring-4 ring-card">
              {i + 1}
            </span>
            <span className="pt-1 leading-tight">
              <span className="block text-[15px] font-black">{t(`home.intro.steps.${s}.title`)}</span>
              <span className="mt-1 block text-sm leading-snug text-ink-3">{t(`home.intro.steps.${s}.text`)}</span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  )
}
