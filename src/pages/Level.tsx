import { Link } from 'react-router-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import PageHeader from '@/layout/PageHeader'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { EXAM_TOTAL } from '@/module/exam/build'
import { useMathLevel, WEAK } from '@/module/exam/level'
import { LESSONS } from '@/module/lesson/content'

// /subject/math/level — «مستواي» بالرياضيات (الحساب بـ module/exam/level.ts)
/** مستوى مادة الرياضيات: /subject/math/level (برجوع)، وجوّا تبويب «مستواي» بلا رجوع */
export default function Level({ back = true }: { back?: boolean }) {
  const t = useT()
  const { predicted, lastCount, units, weak: allWeak, pctOf, hasData, mistakesCount } = useMathLevel()
  const weak = allWeak.slice(0, 6)

  return (
    <main className="pb-[calc(env(safe-area-inset-bottom)+7.5rem)]">
      <PageHeader title={t('level.title')} back={back} />

      {/* الدرجة المتوقعة */}
      <section className="relative mx-4 mt-5 rounded-3xl bg-accent p-5 text-ink shadow-sheet-card ring-1 ring-primary/15">
        <span aria-hidden className="tape absolute -top-3 start-8 h-6 w-20 -rotate-[4deg]" />
        <p className="text-sm font-bold text-primary">{t('level.predicted')}</p>
        {predicted !== undefined ? (
          <>
            <p className="mt-1 text-5xl font-black tabular-nums" dir="ltr">
              {predicted}
              <span className="text-xl opacity-80"> / {EXAM_TOTAL}</span>
            </p>
            <p className="mt-1 text-sm text-ink-2">{t('level.predictedHint', { n: lastCount })}</p>
          </>
        ) : (
          <p className="mt-2 text-[15px] leading-7 font-bold">{t('level.noExam')}</p>
        )}
        <Link
          to="/exams/run"
          className="mt-4 flex h-12 items-center justify-center gap-2 rounded-2xl bg-primary text-[16px] font-black text-white shadow-[0_3px_0_rgb(0_0_0/0.15)] active:translate-y-0.5"
        >
          {t('level.takeExam')}
          <IconRenderer name="arrow_left_outlined" width={18} height={18} />
        </Link>
      </section>

      {/* الدروس الضعيفة */}
      <section className="px-4 pt-6">
        <h3 className="mb-3 text-[17px] font-black">{t('level.weak')}</h3>
        {weak.length === 0 ? (
          <p className="rounded-2xl bg-sheet-card p-4 text-sm text-ink-3">{hasData ? t('level.noWeak') : t('level.noData')}</p>
        ) : (
          <ul className="flex flex-col gap-2.5">
            {weak.map((id) => (
              <li key={id} className="flex items-center gap-3 rounded-2xl bg-sheet-card p-3 shadow-sheet-card">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-bad-soft text-sm font-black text-bad tabular-nums">
                  {Math.round((pctOf(id) ?? 0) * 100)}%
                </span>
                <span className="min-w-0 flex-1 truncate font-black">{LESSONS[id].title}</span>
                <Link to={`/lesson/${id}`} className="shrink-0 rounded-xl bg-primary px-3 py-2 text-sm font-black text-white active:scale-95">
                  {t('level.practice')}
                </Link>
              </li>
            ))}
          </ul>
        )}
        {mistakesCount > 0 && (
          <Link to="/mistakes" className="mt-3 flex h-12 items-center justify-center gap-2 rounded-2xl border-2 border-primary text-[15px] font-black text-primary active:scale-[0.98]">
            {t('level.fixMistakes', { n: mistakesCount })}
          </Link>
        )}
      </section>

      {/* إتقان الوحدات */}
      <section className="px-4 pt-6">
        <h3 className="mb-3 text-[17px] font-black">{t('level.units')}</h3>
        <ul className="flex flex-col gap-3">
          {units.map((u) => (
            <li key={u.key}>
              <Link to={`/subject/math/unit/${u.key.split('-')[0]}/${u.n}`} className="block rounded-2xl bg-sheet-card p-3 shadow-sheet-card active:scale-[0.99]">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="min-w-0 truncate text-sm font-black">
                    <span className="text-ink-3">{t('level.unitOf', { book: u.book, n: u.n })} · </span>
                    {u.title}
                  </span>
                  <span className="shrink-0 text-sm font-black tabular-nums">{u.pct === undefined ? '—' : `${Math.round(u.pct * 100)}%`}</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-primary/15">
                  <div
                    className={cn('h-full rounded-full', u.pct === undefined ? '' : u.pct < WEAK ? 'bg-[#b8361d]' : u.pct < 0.85 ? 'bg-[#c9851a]' : 'bg-[#3f9a30]')}
                    style={{ width: `${(u.pct ?? 0) * 100}%` }}
                  />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
