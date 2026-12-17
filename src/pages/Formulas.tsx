import { Link, useSearchParams } from 'react-router-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import PageHeader from '@/layout/PageHeader'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import Shape from '@/module/formulas/Shape'
import { SOLIDS } from '@/module/formulas/solids'
import MathText from '@/module/lesson/components/MathText'
import { LESSONS } from '@/module/lesson/content'

// /subject/math/formulas — قوانين المساحات والحجوم والمقاطع (الوحدة الرابعة هندسة) بصفحة وحدة، مقسّمة تبويبات.
export default function Formulas() {
  const t = useT()
  const [params, setParams] = useSearchParams()
  const group = SOLIDS.find((g) => g.id === params.get('g')) ?? SOLIDS[0]

  return (
    <main className="pb-[calc(env(safe-area-inset-bottom)+7.5rem)] desk:pb-12">
      <PageHeader title={t('formulas.solidsTitle')} />
      <section className="px-4 pt-5">
        <div role="tablist" className="grid grid-cols-4 gap-1.5 rounded-2xl bg-sheet-card p-1.5">
          {SOLIDS.map((g) => (
            <button
              key={g.id}
              type="button"
              role="tab"
              aria-selected={g.id === group.id}
              onClick={() => setParams({ g: g.id }, { replace: true })}
              className={cn('rounded-xl py-2 text-[13px] font-black transition', g.id === group.id ? 'bg-primary text-white' : 'text-ink-2')}
            >
              {g.title}
            </button>
          ))}
        </div>
        {group.hint && <p className="mt-3 text-[13px] text-ink-3">{group.hint}</p>}

        <ul className="mt-3 flex flex-col gap-2.5">
          {group.cards.map((c) => {
            const lesson = c.lesson ? LESSONS[c.lesson] : undefined
            return (
              <li key={c.title} className="rounded-2xl bg-card p-3.5 shadow-sheet-card">
                <div className="flex items-center gap-3">
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[16px] font-black">{c.title}</h3>
                    <ul className="mt-1.5 flex flex-col gap-1">
                      {c.lines.map((l) => (
                        <li key={l} className="flex gap-1.5 text-[14px] leading-7 text-ink-2">
                          <span aria-hidden className="mt-3 size-1.5 shrink-0 rounded-full bg-primary" />
                          <MathText text={l} />
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Shape id={c.shape} section={c.section} className="w-[92px] shrink-0" />
                </div>
                {lesson && (
                  <Link to={`/lesson/${c.lesson}`} className="mt-2 inline-flex items-center gap-1 rounded-full bg-surface px-3 py-1 text-[12.5px] font-black text-primary">
                    {t('formulas.fromLesson', { title: lesson.title })}
                    <IconRenderer name="arrow_left_outlined" width={14} height={14} />
                  </Link>
                )}
              </li>
            )
          })}
        </ul>

        {group.notes && (
          <div className="mt-3 rounded-2xl bg-soft ring-1 ring-soft-edge p-3.5">
            <h3 className="text-[15px] font-black text-primary">{t('formulas.notes')}</h3>
            <ul className="mt-1.5 flex flex-col gap-1.5">
              {group.notes.map((n) => (
                <li key={n} className="text-[14px] leading-7 text-ink-2">
                  <MathText text={n} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </main>
  )
}
