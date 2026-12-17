import { useState } from 'react'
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
  const [openYear, setOpenYear] = useState<string | null>(null)
  // الدورات حسب السنة («دورة 2019 — حلب» ← «دورة 2019»)
  const groups: [string, typeof PAPERS][] = []
  for (const p of PAPERS) {
    const year = p.label.split(' — ')[0]
    const g = groups.find(([y]) => y === year)
    if (g) g[1].push(p)
    else groups.push([year, [p]])
  }

  return (
    <main className="pb-[calc(env(safe-area-inset-bottom)+7.5rem)] desk:pb-12">
      <PageHeader title={t('exam.pageTitle')} />

      <section className="relative mx-4 mt-5 rounded-3xl bg-soft p-5 text-ink shadow-sheet-card ring-1 ring-soft-edge">
        <p className="text-sm font-bold text-primary">{t('subjects.math')}</p>
        <h2 className="mt-1 text-2xl leading-tight font-black">{t('exam.title')}</h2>
        <p className="mt-1 text-sm text-ink-2">{t('exam.meta', { minutes: EXAM_MINUTES, total: EXAM_TOTAL })}</p>
        <ul className="mt-4 grid grid-cols-4 gap-2 text-center">
          {TEMPLATE.map((p) => (
            <li key={p.label} className="rounded-xl bg-surface px-1 py-2 leading-tight text-primary ring-1 ring-soft-edge">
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

      <Link to="/subject/math/level" className="mx-4 mt-5 flex items-center gap-3 rounded-2xl bg-card p-4 shadow-sheet-card active:scale-[0.99]">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-soft ring-1 ring-soft-edge text-primary">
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
          {groups.map(([year, papers]) =>
            papers.length === 1 ? (
              <li key={year}>
                <PaperCard paper={papers[0]} owned={owned} />
              </li>
            ) : (
              // سنة فيها دورة لكل محافظة (2019): كرت واحد بينفتح لأسماء المحافظات، بدل 14 كرت ورا بعض
              <li key={year} className="col-span-2 rounded-2xl bg-card shadow-sheet-card">
                <button type="button" onClick={() => setOpenYear(openYear === year ? null : year)} className="flex w-full items-center gap-2 p-3 text-start" aria-expanded={openYear === year}>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[15px] leading-6 font-black">{year}</span>
                    <span className="mt-1 block text-[11px] text-ink-3">{t('exam.governorates', { n: papers.length })}</span>
                  </span>
                  <IconRenderer name="caret_down_outlined" width={20} height={20} className={cn('shrink-0 text-ink-3 transition-transform', openYear === year && 'rotate-180')} />
                </button>
                {openYear === year && (
                  <ul className="grid grid-cols-2 gap-2 px-3 pb-3">
                    {papers.map((p) => (
                      <li key={p.id}>
                        <PaperCard paper={p} owned={owned} place />
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ),
          )}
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
              <li key={a.at} className="rounded-2xl bg-card p-3 shadow-sheet-card">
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
                      <div className="h-1.5 overflow-hidden rounded-full bg-sheet-card">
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

/** كرت دورة: اسمها (أو المحافظة بس جوّا سنتها) ووقتها، وأفضل درجة إذا انحلّت (بلا «لم تُحلّ بعد» على كل كرت) */
function PaperCard({ paper: p, owned, place }: { paper: (typeof PAPERS)[number]; owned: boolean; place?: boolean }) {
  const t = useT()
  const showSubscribe = useSubscribeSheet((s) => s.show)
  const top = useExamAttempts((s) => s.attempts.filter((a) => a.paper === p.id).reduce((m, a) => Math.max(m, a.total), -1))
  const [year, where] = p.label.split(' — ')
  const inner = (
    <>
      <span className={cn('block leading-6 font-black', place ? 'text-sm' : 'text-[15px]')}>{place ? where : year}</span>
      {!place && where && <span className="block text-sm font-bold text-primary">{where}</span>}
      {!place && <span className="mt-1 block text-[11px] text-ink-3">{t('exam.paperMeta', { minutes: p.minutes, total: p.total })}</span>}
      {top >= 0 && <span className="mt-2 inline-block rounded-full bg-soft ring-1 ring-soft-edge px-2 py-0.5 text-[11px] font-black text-primary tabular-nums">{t('exam.best', { best: top })}</span>}
    </>
  )
  const box = cn('block h-full w-full rounded-2xl p-3 text-start', place ? 'bg-surface ring-1 ring-rule' : 'bg-card shadow-sheet-card')
  return owned ? (
    <Link to={`/exams/paper/${p.id}`} className={cn(box, 'active:scale-[0.98]')}>
      {inner}
    </Link>
  ) : (
    <button type="button" onClick={() => showSubscribe({ subjects: ['math'] })} className={cn(box, 'opacity-80')}>
      {inner}
    </button>
  )
}
