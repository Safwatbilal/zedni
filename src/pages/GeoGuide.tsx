import { Link, useSearchParams } from 'react-router-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import PageHeader from '@/layout/PageHeader'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { GUIDE, type GuideRule } from '@/module/formulas/guide'
import MathText, { Frac } from '@/module/lesson/components/MathText'
import { FigureSvg } from '@/module/lesson/components/explain/Figure'
import { LESSONS } from '@/module/lesson/content'

// /subject/math/guide — دليل الهندسة: الطالب بيختار شو المطلوب بالسؤال (زاوية، ضلع، تعامد…) وبيطلعله شو بيستعمل، مع رسمة ودرسها بالكتاب.
export default function GeoGuide() {
  const t = useT()
  const [params, setParams] = useSearchParams()
  const group = GUIDE.find((g) => g.id === params.get('g')) ?? GUIDE[0]

  return (
    <main className="pb-[calc(env(safe-area-inset-bottom)+7.5rem)] desk:pb-12">
      <PageHeader title={t('formulas.guideTitle')} />
      <section className="px-4 pt-5">
        <p className="text-[15px] font-bold text-ink-2">{t('formulas.guideLead')}</p>
        {/* المطلوب */}
        <div role="tablist" className="mt-3 grid grid-cols-2 gap-2">
          {GUIDE.map((g) => {
            const on = g.id === group.id
            return (
              <button
                key={g.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setParams({ g: g.id }, { replace: true })}
                className={cn(
                  'flex items-center gap-2 rounded-2xl p-2.5 text-start transition active:scale-[0.97]',
                  on ? 'bg-primary text-white shadow-sheet-card' : 'bg-sheet-card text-ink',
                )}
              >
                <IconRenderer name={g.icon} width={22} height={22} className={cn('shrink-0', on ? '' : 'text-primary')} />
                <span className="min-w-0 text-[13.5px] leading-tight font-black">{g.title}</span>
              </button>
            )
          })}
        </div>

        <h2 className="mt-6 text-[19px] font-black">{group.title}</h2>
        <p className="mt-0.5 text-[13px] text-ink-3">{t('formulas.rulesCount', { n: group.rules.length, hint: group.hint })}</p>
        <ul className="mt-3 flex flex-col gap-2.5">
          {group.rules.map((r) => (
            <RuleCard key={r.title} r={r} />
          ))}
        </ul>
      </section>
    </main>
  )
}

function RuleCard({ r }: { r: GuideRule }) {
  const t = useT()
  const lesson = r.lesson ? LESSONS[r.lesson] : undefined
  return (
    <li className="rounded-2xl bg-card p-3.5 shadow-sheet-card">
      <h3 className="text-[15.5px] font-black">{r.title}</h3>
      <MathText text={r.text} className="mt-1 block text-[14px] leading-7 whitespace-pre-line text-ink-2" />
      {/* الرسمة تحت النص وبعرض مريح كرمال تنقرا أسماء النقاط */}
      {r.figure && (
        <div className="mt-2 rounded-xl bg-surface px-2 py-1">
          <FigureSvg fig={r.figure} className="mx-auto block max-h-[170px] w-full max-w-[240px]" />
        </div>
      )}
      {r.table === 'famous' && <FamousTable />}
      {lesson ? (
        <Link to={`/lesson/${r.lesson}`} className="mt-2.5 inline-flex items-center gap-1 rounded-full bg-surface px-3 py-1 text-[12.5px] font-black text-primary">
          {t('formulas.fromLesson', { title: lesson.title })}
          <IconRenderer name="arrow_left_outlined" width={14} height={14} />
        </Link>
      ) : (
        <span className="mt-2.5 inline-block text-[12px] text-ink-3">{t('formulas.earlier')}</span>
      )}
    </li>
  )
}

// جدول النسب الشهيرة متل الكتاب (ص 13 – 14)
function FamousTable() {
  const r2 = <Frac n="√2" d="2" />
  const r3 = <Frac n="√3" d="2" />
  const half = <Frac n="1" d="2" />
  const rows: [string, React.ReactNode[]][] = [
    ['sin', [half, r2, r3]],
    ['cos', [r3, r2, half]],
    ['tan', [<Frac key="t" n="√3" d="3" />, '1', '√3']],
  ]
  return (
    <table dir="ltr" className="mt-3 w-full overflow-hidden rounded-xl bg-surface text-center text-[15px] font-bold">
      <thead>
        <tr className="bg-soft ring-1 ring-soft-edge text-primary">
          <th className="py-1.5" />
          <th>30°</th>
          <th>45°</th>
          <th>60°</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([name, cells]) => (
          <tr key={name} className="border-t border-rule">
            <th className="py-2 font-black">{name}</th>
            {cells.map((c, i) => (
              <td key={i}>{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
