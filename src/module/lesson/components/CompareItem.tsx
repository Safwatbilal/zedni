import { useMemo, useState } from 'react'
import { cn } from '@/lib/utils'
import { useT } from '@/lib/i18n'
import { compareBlanks, gradeCells, type CellResult } from '../grade'
import type { Item } from '../types'
import MathText from './MathText'
import { NumBadge, QText, SciShell, WhyCard, type Graded } from './SciParts'
import { useCellVoice } from './voice'
import { PointsAnswer } from './RecallItem'
import { statusClass } from './sci-style'
import { ItemHead } from './shared'

type Compare = Extract<Item, { kind: 'compare' }>

// مقارنة: جدول نظامي متل الورقة (خطوط بين الخانات)، الخانات المعطاة مكتوبة والفاضية مرقّمة (صف صف، من اليمين لليسار).
// الطالب بيكتب بكل خانة أو بيحكي بزر الصوت تحت (بالخانة المختارة، أو «واحد كذا، اتنين كذا»)، والتصحيح خانة خانة بمكانها بالجدول.
export default function CompareItem({ item, onDone }: { item: Compare; onDone: (perfect: boolean) => void }) {
  const t = useT()
  const blanks = useMemo(() => compareBlanks(item.rows), [item])
  // رقم كل خانة فاضية بالجدول: [صف][عمود] ← رقمها (من 0)
  const index = useMemo(() => {
    let k = 0
    return item.rows.map((r) => r.cells.map((c) => (typeof c === 'string' ? -1 : k++)))
  }, [item])
  const [cells, setCells] = useState<string[]>(() => blanks.map(() => ''))
  const { voice, setFocus, active } = useCellVoice(cells, setCells)
  const [results, setResults] = useState<CellResult[] | null>(null)
  const [graded, setGraded] = useState<Graded | null>(null)
  const max = blanks.length * item.markEach
  const grade = (cs: string[], revealed: boolean) => {
    const rs = gradeCells(cs, blanks)
    setResults(rs)
    setGraded({ score: rs.filter((r) => r.status === 'ok').length * item.markEach, revealed })
  }
  return (
    <SciShell
      item={item}
      max={max}
      graded={graded}
      canSend={cells.some((c) => c.trim())}
      onSend={() => grade(cells, false)}
      onReveal={() => grade([], true)}
      answer={<PointsAnswer points={blanks} />}
      onDone={onDone}
      voice={voice}
    >
      <ItemHead item={item} />
      <QText text={item.q} />
      <div className="overflow-x-auto rounded-2xl border border-ink/15 bg-surface">
        <table className="w-full min-w-[320px] table-fixed border-collapse text-[14px]">
          <thead>
            <tr className="bg-soft">
              <th className="w-[24%] border-b border-ink/15 px-2 py-2.5" />
              {item.cols.map((c, i) => (
                <th key={i} className="border-b border-s border-ink/15 px-2 py-2.5 text-center leading-snug font-black text-primary">
                  <MathText text={c} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {item.rows.map((r, ri) => (
              <tr key={ri} className="border-b border-ink/10 last:border-b-0">
                <th className="bg-soft/50 px-2 py-2.5 text-start align-middle text-[13px] leading-snug font-black break-words text-ink">
                  <MathText text={r.aspect} />
                </th>
                {r.cells.map((c, ci) => {
                  if (typeof c === 'string')
                    return (
                      <td key={ci} className="border-s border-ink/15 px-2.5 py-2.5 align-middle leading-[1.6] font-bold break-words">
                        <MathText text={c} />
                      </td>
                    )
                  const k = index[ri][ci]
                  const res = results?.[k]
                  return (
                    <td
                      key={ci}
                      onClick={() => !res && setFocus(k)}
                      className={cn(
                        'relative border-s border-ink/15 p-0 align-top',
                        res && statusClass(res.status),
                        !res && active === k && 'bg-soft/40 shadow-[inset_0_0_0_2px_var(--color-primary)]',
                      )}
                    >
                      <NumBadge n={k + 1} status={res?.status ?? 'idle'} className="absolute top-1.5 start-1.5 size-4.5 text-[10px]" />
                      {res ? (
                        <div className="px-2.5 pt-6 pb-2 leading-[1.6] font-bold break-words">
                          {res.status === 'missing' ? null : <span className={cn('block', res.status === 'wrong' && 'line-through decoration-2')}>{res.said}</span>}
                          {res.status !== 'ok' && (
                            <span className="block text-good">
                              <MathText text={c.text} />
                            </span>
                          )}
                        </div>
                      ) : (
                        <textarea
                          value={cells[k]}
                          rows={3}
                          placeholder={t('answer.placeholderCell')}
                          onFocus={() => setFocus(k)}
                          onChange={(e) => setCells(cells.map((x, j) => (j === k ? e.target.value : x)))}
                          className="block w-full min-w-0 resize-none bg-transparent px-2.5 pt-6 pb-2 text-[14px] leading-[1.6] font-bold outline-none placeholder:font-medium placeholder:text-ink-3"
                        />
                      )}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {results && <WhyCard why={item.why} page={item.page} />}
    </SciShell>
  )
}
