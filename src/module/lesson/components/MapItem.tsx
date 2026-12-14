import { useMemo, useState } from 'react'
import { cn } from '@/lib/utils'
import { gradeCells, mapBlanks, type CellResult } from '../grade'
import type { Item, MapNode, Point } from '../types'
import MathText from './MathText'
import { CellList, NumBadge, QText, SciShell, WhyCard, type Graded } from './SciParts'
import { useCellVoice } from './voice'
import { PointsAnswer } from './RecallItem'
import { statusClass } from './sci-style'
import { ItemHead } from './shared'

type MapQ = Extract<Item, { kind: 'map' }>

/** صندوق بالمخطط مع أولاده تحته؛ الخط من الأب وعليه كلمة السهم (edge) */
function Branch({ node, num, cells, results, first, last, only }: { node: MapNode; num: Map<Point, number>; cells: string[]; results: CellResult[] | null; first?: boolean; last?: boolean; only?: boolean }) {
  const kids = node.children ?? []
  const blank = typeof node.node === 'string' ? undefined : num.get(node.node)
  const res = blank !== undefined ? results?.[blank] : undefined
  const typed = blank !== undefined ? cells[blank] : ''
  return (
    <div className="relative flex flex-col items-center px-1">
      {/* وصلة من الأب: خط أفقي (لو في إخوة) + عمودي + كلمة السهم */}
      {first !== undefined && (
        <>
          {!only && <span aria-hidden className={cn('absolute top-0 h-0.5 bg-ink/35', first ? 'start-1/2 end-0' : last ? 'start-0 end-1/2' : 'inset-x-0')} />}
          <span aria-hidden className="h-3 w-0.5 bg-ink/35" />
          {node.edge && <span className="rounded-md bg-soft ring-1 ring-soft-edge px-1.5 py-0.5 text-[12px] font-bold whitespace-nowrap text-primary">{node.edge}</span>}
          <span aria-hidden className="h-2.5 w-0.5 bg-ink/35" />
        </>
      )}
      {typeof node.node === 'string' ? (
        <span className="max-w-28 rounded-xl border-2 border-ink/20 bg-sheet-card px-2 py-1.5 text-center text-[13px] leading-snug font-black">
          <MathText text={node.node} />
        </span>
      ) : (
        <span className={cn('flex max-w-28 min-w-16 items-center gap-1 rounded-xl border-2 px-1.5 py-1 text-[13px] leading-snug font-bold', res ? statusClass(res.status) : 'border-dashed border-primary bg-surface')}>
          <NumBadge n={(blank ?? 0) + 1} status={res?.status ?? 'idle'} className="size-5 text-[11px]" />
          <span className={cn('flex-1 text-center', res?.status === 'wrong' && 'line-through')}>{res ? res.said : typed}</span>
        </span>
      )}
      {kids.length > 0 && (
        <>
          <span aria-hidden className="h-3 w-0.5 bg-ink/35" />
          <div className="flex items-start">
            {kids.map((c, i) => (
              <Branch key={i} node={c} num={num} cells={cells} results={results} first={i === 0} last={i === kids.length - 1} only={kids.length === 1} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

// خارطة مفاهيم / مخطط: شجرة صناديق، المعطى مكتوب والفاضي مرقّم (من فوق لتحت، من اليمين لليسار).
// الطالب بيكتب بخانات تحت المخطط أو بيحكي «واحد كذا…»، وبعد التصحيح كل صندوق بيتلوّن بمكانه.
export default function MapItem({ item, onDone }: { item: MapQ; onDone: (perfect: boolean) => void }) {
  const blanks = useMemo(() => mapBlanks(item.root), [item])
  const num = useMemo(() => new Map(blanks.map((p, i) => [p, i])), [blanks])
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
      <div className="-mx-5 mb-4 overflow-x-auto px-5 pb-2">
        <div className="mx-auto w-max min-w-full py-2">
          <Branch node={item.root} num={num} cells={cells} results={results} />
        </div>
      </div>
      <CellList cells={cells} setCells={setCells} onFocus={setFocus} active={active} results={results} answers={blanks} />
      {results && <WhyCard why={item.why} page={item.page} />}
    </SciShell>
  )
}
