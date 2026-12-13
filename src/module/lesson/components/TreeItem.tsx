import { useEffect, useMemo, useRef, useState } from 'react'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import type { Explain, Item, TreeBranch } from '../types'
import { Card } from './explain/parts'
import Feedback from './Feedback'
import MathText from './MathText'
import { ItemHead, ItemShell } from './shared'

type Tree = Extract<Item, { kind: 'tree' }>
type Done = { tile: string; ok: boolean; gave?: boolean }

// «ارسم شجرة الإمكانات» متل الورقة: الشجرة مرسومة بنتائجها، والطالب بيحط احتمال كل فرع.
// الفروع بالترتيب: فروع التجربة الأولى، بعدين فروع التانية تحت كل نتيجة. الفرع الحالي بيلمع، والقطع تحت.
// درجة الشجرة بتتوزّع على الفروع، والغلط بيخسّر هالفرع بس.

/** قيمة الاحتمال كرقم ('$2/6$' = '$1/3$' = '$0.33…$') كرمال الكسر المكافئ ما ينحسب غلط */
const valueOf = (s: string) => {
  const t = s.replace(/[$\s]/g, '').replace('−', '-')
  const m = t.match(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/)
  if (m) return Number(m[1]) / Number(m[2])
  const n = Number(t)
  return Number.isFinite(n) ? n : NaN
}
const same = (a: string, b: string) => a === b || Math.abs(valueOf(a) - valueOf(b)) < 1e-9

type Node = { b: TreeBranch; x: number; level: 1 | 2; parentX: number; path: string }

/** مواضع العقد بالنسبة المئوية: الأوراق موزّعة بالتساوي، والأب بنص أولاده */
function layout(tree: TreeBranch[]): Node[] {
  const deep = tree.some((b) => b.children?.length)
  const leaves = deep ? tree.reduce((s, b) => s + (b.children?.length || 1), 0) : tree.length
  const step = 100 / leaves
  const out: Node[] = []
  const second: Node[] = []
  let k = 0
  for (const b of tree) {
    if (deep && b.children?.length) {
      const xs = b.children.map(() => step * (k++ + 0.5))
      const px = (xs[0] + xs[xs.length - 1]) / 2
      out.push({ b, x: px, level: 1, parentX: 50, path: b.label })
      b.children.forEach((c, i) => second.push({ b: c, x: xs[i], level: 2, parentX: px, path: `${b.label} ${c.label}` }))
    } else out.push({ b, x: step * (k++ + 0.5), level: 1, parentX: 50, path: b.label })
  }
  return [...out, ...second]
}

export default function TreeItem({ item, onDone, onProgress }: { item: Tree; onDone: (perfect: boolean) => void; onProgress?: (p: number) => void }) {
  const t = useT()
  const nodes = useMemo(() => layout(item.tree), [item])
  const deep = nodes.some((n) => n.level === 2)
  // درجة كل فرع: القسمة بالتساوي والباقي على الأوائل
  const marks = useMemo(() => {
    const base = Math.floor(item.mark / nodes.length)
    return nodes.map((_, i) => base + (i < item.mark - base * nodes.length ? 1 : 0))
  }, [item.mark, nodes])
  const tiles = useMemo(() => {
    const a = [...item.tiles]
    for (let k = a.length - 1; k > 0; k--) {
      const r = Math.floor(Math.random() * (k + 1))
      ;[a[k], a[r]] = [a[r], a[k]]
    }
    return a
  }, [item])

  const [done, setDone] = useState<Done[]>([])
  const [feedback, setFeedback] = useState<null | boolean>(null)
  const endRef = useRef<HTMLDivElement>(null)
  const index = done.length - (feedback === null ? 0 : 1)
  const cur = nodes[index]

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [done.length])

  const pick = (tile: string) => {
    if (!cur || feedback !== null) return
    const ok = same(tile, cur.b.p)
    setDone((d) => [...d, { tile, ok }])
    setFeedback(ok)
  }
  const reveal = () => {
    setDone((d) => [...d, { tile: '', ok: false, gave: true }])
    setFeedback(false)
  }
  const advance = () => {
    setFeedback(null)
    onProgress?.(done.length / nodes.length)
    if (done.length >= nodes.length) onDone(done.every((d) => d.ok))
  }

  const explain: Explain | undefined = cur
    ? (item.explain ?? { kind: 'lines', lines: cur.level === 2 ? [`${cur.path}`, `${cur.b.p}`] : [`${cur.b.label}`, `${cur.b.p}`] })
    : undefined

  const H = deep ? 250 : 140
  const yOf = (level: 0 | 1 | 2) => (level === 0 ? 18 : level === 1 ? (deep ? 118 : 118) : 228)

  return (
    <ItemShell
      onReveal={cur && feedback === null ? reveal : undefined}
      bottom={
        feedback !== null &&
        cur && (
          <Feedback
            ok={feedback}
            page={item.page}
            mark={marks[index]}
            why={item.why}
            explain={explain}
            answer={<MathText text={cur.b.p} />}
            revealed={!!done[index]?.gave}
            onNext={advance}
          />
        )
      }
    >
      <ItemHead item={item} />
      <p className="mb-3 rounded-2xl bg-sheet-card p-4 text-[19px] leading-[2] font-bold shadow-sheet-card">
        {item.q.split('\n').map((line, i) => (
          <MathText key={i} text={line} className="block" />
        ))}
      </p>
      <p className="mb-2 flex items-center justify-between text-[13px] font-bold text-ink-3">
        <span>{t('tree.hint')}</span>
        <span className="tabular-nums">
          {Math.min(done.length, nodes.length)}/{nodes.length}
        </span>
      </p>

      <Card className="px-1 py-2">
        <div className="relative w-full" style={{ height: H }} dir="ltr">
          <svg className="absolute inset-0 h-full w-full" viewBox={`0 0 100 ${H}`} preserveAspectRatio="none">
            {nodes.map((n, i) => (
              <line
                key={i}
                x1={n.parentX}
                y1={yOf((n.level - 1) as 0 | 1) + 10}
                x2={n.x}
                y2={yOf(n.level) - 12}
                stroke={i === index && feedback === null ? 'var(--color-primary)' : 'var(--fig-axis)'}
                strokeWidth={i === index && feedback === null ? 3 : 1.6}
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
          {/* الجذر */}
          <span className="absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink-2" style={{ left: '50%', top: yOf(0) }} />
          {nodes.map((n, i) => {
            const d = done[i]
            const isCur = i === index && feedback === null
            const midX = (n.parentX + n.x) / 2
            const midY = (yOf((n.level - 1) as 0 | 1) + yOf(n.level)) / 2
            return (
              <div key={i}>
                {/* النتيجة */}
                <span
                  className="absolute -translate-x-1/2 -translate-y-1/2 rounded-lg bg-surface px-1.5 py-0.5 text-[14px] font-black whitespace-nowrap shadow-sm ring-1 ring-rule"
                  style={{ left: `${n.x}%`, top: yOf(n.level) }}
                >
                  <MathText text={n.b.label} />
                </span>
                {/* احتمال الفرع: فراغ لحد ما ينحط */}
                <span
                  className={cn(
                    'absolute grid min-w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-md px-1 text-[13px] font-black whitespace-nowrap',
                    d ? (d.ok ? 'bg-good-soft text-good' : 'bg-bad-soft text-bad') : isCur ? 'h-7 animate-pulse border-2 border-primary bg-primary/10' : 'h-6 border-2 border-dashed border-ink/25 bg-surface',
                  )}
                  style={{ left: `${midX}%`, top: midY }}
                >
                  {d && <MathText text={n.b.p} />}
                </span>
              </div>
            )
          })}
        </div>
      </Card>

      {cur && feedback === null && (
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {tiles.map((tile) => (
            <button
              key={tile}
              type="button"
              onClick={() => pick(tile)}
              className="min-w-14 rounded-xl border-2 border-rule bg-surface px-3 py-2 text-[17px] font-black shadow-[0_3px_0_var(--color-rule)] active:translate-y-0.5 active:shadow-none"
            >
              <MathText text={tile} />
            </button>
          ))}
        </div>
      )}
      <div ref={endRef} />
    </ItemShell>
  )
}
