import { Link } from 'react-router-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import PageHeader from '@/layout/PageHeader'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { EXAM_MINUTES, EXAM_TOTAL } from '@/module/exam/build'
import { PAPERS } from '@/module/exam/papers'
import { useExamAttempts } from '@/module/exam/store'
import { useOwned } from '@/module/home/store'
import { useSubscribeSheet } from '@/module/subscribe/store'

// /subject/math/exams — «الدورات والنماذج» جوّا صفحة المادة: نموذج امتحاني بالوقت (قالب 2026 مع الاختيار)، «مستواي»، الدورات الكاملة، ومحاولات الطالب.
const TEMPLATE = [
  { n: '7/9', label: 'اختر', w: 70 },
  { n: '3/4', label: 'أكمل', w: 30 },
  { n: '4/5', label: 'تمارين', w: 300 },
  { n: '2/3', label: 'مسائل', w: 200 },
]
export default function Exams() {
  const t = useT()
  const owned = useOwned().includes('math')
  const attempts = useExamAttempts((s) => s.attempts)
  const showSubscribe = useSubscribeSheet((s) => s.show)
  const best = attempts.reduce((m, a) => Math.max(m, a.total), 0)

  return (
    <main className="pb-[calc(env(safe-area-inset-bottom)+7.5rem)]">
      <PageHeader title={t('exam.pageTitle')} />

      <section className="relative mx-4 mt-5 rounded-3xl bg-accent p-5 text-ink shadow-sheet-card ring-1 ring-primary/15">
        <span aria-hidden className="tape absolute -top-3 start-8 h-6 w-20 -rotate-[4deg]" />
        <p className="text-sm font-bold text-primary">{t('subjects.math')}</p>
        <h2 className="mt-1 text-2xl leading-tight font-black">{t('exam.title')}</h2>
        <p className="mt-1 text-sm text-ink-2">{t('exam.meta', { minutes: EXAM_MINUTES, total: EXAM_TOTAL })}</p>
        <ul className="mt-4 grid grid-cols-4 gap-2 text-center">
          {TEMPLATE.map((p) => (
            <li key={p.label} className="rounded-xl bg-surface px-1 py-2 leading-tight text-primary ring-1 ring-primary/15">
              <span className="block text-lg font-black" dir="ltr">{p.n}</span>
              <span className="block text-[11px] font-bold">{p.label}</span>
              <span className="block text-[10px] opacity-80">{p.w}</span>
            </li>
          ))}
        </ul>
        {owned ? (
          <Link
            to="/exams/run"
            className="mt-4 flex h-12 items-center justify-center gap-2 rounded-2xl bg-primary text-[16px] font-black text-white shadow-[0_3px_0_rgb(0_0_0/0.15)] active:translate-y-0.5"
          >
            {t('exam.start')}
            <IconRenderer name="arrow_left_outlined" width={18} height={18} />
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => showSubscribe({ subjects: ['math'] })}
            className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-primary text-[16px] font-black text-white"
          >
            <IconRenderer name="lock_outlined" width={18} height={18} />
            {t('exam.locked')}
          </button>
        )}
      </section>
      <p className="px-5 pt-2 text-xs text-ink-3">{t('exam.note')}</p>

      <Link to="/subject/math/level" className="mx-4 mt-5 flex items-center gap-3 rounded-2xl bg-sheet-card p-4 shadow-sheet-card active:scale-[0.99]">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
          <IconRenderer name="star_filled" width={22} height={22} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-black">{t('level.title')}</span>
          <span className="block text-xs text-ink-3">{t('level.cardHint')}</span>
        </span>
        <IconRenderer name="arrow_left_outlined" width={18} height={18} className="shrink-0 text-ink-3" />
      </Link>

      <section className="px-4 pt-6">
        <h3 className="text-[17px] font-black">{t('exam.papers')}</h3>
        <p className="mt-0.5 mb-3 text-xs text-ink-3">{t('exam.papersHint')}</p>
        <ul className="grid grid-cols-2 gap-2.5">
          {PAPERS.map((p) => {
            const tries = attempts.filter((a) => a.paper === p.id)
            const top = tries.reduce((m, a) => Math.max(m, a.total), -1)
            const inner = (
              <>
                <span className="block text-[15px] leading-6 font-black">{p.label.split(' — ')[0]}</span>
                {p.label.includes(' — ') && <span className="block text-sm font-bold text-primary">{p.label.split(' — ')[1]}</span>}
                <span className="mt-1 block text-[11px] text-ink-3">{t('exam.paperMeta', { minutes: p.minutes, total: p.total })}</span>
                <span className={cn('mt-2 inline-block rounded-full px-2 py-0.5 text-[11px] font-black tabular-nums', top >= 0 ? 'bg-primary/10 text-primary' : 'bg-surface text-ink-3')}>
                  {top >= 0 ? t('exam.best', { best: top }) : t('exam.notTried')}
                </span>
              </>
            )
            return (
              <li key={p.id}>
                {owned ? (
                  <Link to={`/exams/paper/${p.id}`} className="block h-full rounded-2xl bg-sheet-card p-3 shadow-sheet-card active:scale-[0.98]">
                    {inner}
                  </Link>
                ) : (
                  <button type="button" onClick={() => showSubscribe({ subjects: ['math'] })} className="block h-full w-full rounded-2xl bg-sheet-card p-3 text-start opacity-80">
                    {inner}
                  </button>
                )}
              </li>
            )
          })}
        </ul>
      </section>

      {attempts.length > 0 && (
        <section className="px-4 pt-6">
          <div className="mb-3 flex items-baseline justify-between">
            <h3 className="text-[17px] font-black">{t('exam.history')}</h3>
            <span className="text-sm font-bold text-primary">{t('exam.best', { best })}</span>
          </div>
          <ul className="flex flex-col gap-3">
            {attempts.map((a) => (
              <li key={a.at} className="rounded-2xl bg-sheet-card p-3 shadow-sheet-card">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-lg font-black tabular-nums">
                    {a.total} <span className="text-sm text-ink-3">/ {a.max}</span>
                  </span>
                  <span className="min-w-0 truncate text-xs text-ink-3">
                    {a.label} · {new Date(a.at).toLocaleDateString('ar-SY-u-nu-latn', { day: 'numeric', month: 'long' })}
                  </span>
                </div>
                <div className="mt-2 flex gap-2">
                  {a.parts.map((p, i) => (
                    <div key={i} className="min-w-0 flex-1">
                      <div className="h-1.5 overflow-hidden rounded-full bg-primary/15">
                        <div className="h-full rounded-full bg-primary" style={{ width: `${p.max ? (p.score / p.max) * 100 : 0}%` }} />
                      </div>
                      <p className="mt-1 text-[11px] text-ink-3 tabular-nums">
                        {p.score}/{p.max}
                      </p>
                    </div>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  )
}
