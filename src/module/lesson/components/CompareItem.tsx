import { useMemo, useState } from 'react'
import { cn } from '@/lib/utils'
import { compareBlanks, gradeCells, type CellResult } from '../grade'
import type { Item } from '../types'
import MathText from './MathText'
import { NumBadge, QText, SciShell, WhyCard, type Graded } from './SciParts'
import { useCellVoice } from './voice'
import { PointsAnswer } from './RecallItem'
import { statusClass } from './sci-style'
import { ItemHead } from './shared'

type Compare = Extract<Item, { kind: 'compare' }>

// مقارنة: جدول متل الورقة، الخانات المعطاة مكتوبة والفاضية مرقّمة (صف صف، من اليمين لليسار).
// الطالب بيكتب بكل خانة أو بيحكي بزر الصوت تحت (بالخانة المختارة، أو «واحد كذا، اتنين كذا»)، والتصحيح خانة خانة بمكانها بالجدول.
export default function CompareItem({ item, onDone }: { item: Compare; onDone: (perfect: boolean) => void }) {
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
      <div className="-mx-1 overflow-x-auto px-1 pb-1">
        <table className="w-full table-fixed border-separate border-spacing-1 text-[14px]">
          <thead>
            <tr>
              <th className="w-[22%]" />
              {item.cols.map((c, i) => (
                <th key={i} className="rounded-xl bg-primary px-1.5 py-2 text-center leading-snug font-black text-primary-foreground">
                  <MathText text={c} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {item.rows.map((r, ri) => (
              <tr key={ri}>
                <th className="rounded-xl bg-soft ring-1 ring-soft-edge px-1.5 py-2 text-start align-middle text-[13px] leading-snug font-black break-words text-primary">
                  <MathText text={r.aspect} />
                </th>
                {r.cells.map((c, ci) => {
                  if (typeof c === 'string')
                    return (
                      <td key={ci} className="rounded-xl bg-sheet-card px-2 py-2 align-middle leading-[1.6] font-bold break-words">
                        <MathText text={c} />
                      </td>
                    )
                  const k = index[ri][ci]
                  const res = results?.[k]
                  return (
                    <td key={ci} className={cn('rounded-xl border-2 p-1 align-top', statusClass(res?.status ?? 'idle'), !res && active === k && 'border-primary ring-4 ring-soft-edge')}>
                      <div className="flex items-start gap-1">
                        <NumBadge n={k + 1} status={res?.status ?? 'idle'} className="mt-0.5 size-5 text-[11px]" />
                        {res ? (
                          <div className="min-w-0 flex-1 py-0.5 leading-[1.6] font-bold break-words">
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
                            rows={2}
                            onFocus={() => setFocus(k)}
                            onChange={(e) => setCells(cells.map((x, j) => (j === k ? e.target.value : x)))}
                            className="w-full min-w-0 flex-1 resize-none bg-transparent px-0.5 text-[14px] leading-[1.6] font-bold outline-none"
                          />
                        )}
                      </div>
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
