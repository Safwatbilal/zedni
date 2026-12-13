import { useEffect, useMemo, useRef, useState } from 'react'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import type { Explain, GLine, GPoint, Item, PlotTask } from '../types'
import { GraphLegend, GraphSvg, LINE_COLORS } from './explain/Graph'
import { Card } from './explain/parts'
import Feedback from './Feedback'
import MathText from './MathText'
import { ItemHead, Printed, ItemShell } from './shared'

type Plot = Extract<Item, { kind: 'plot' }>
type Pt = { x: number; y: number }
/** نتيجة كل مهمة: النقاط يلي كبسها وإذا صح */
type Done = { picks: Pt[]; ok: boolean; gave?: boolean }

const TAG_LABEL = { method: 'lesson.tagMethod', sub: 'lesson.tagSub', result: 'lesson.tagResult' } as const
const minus = (n: number) => String(n).replace('-', '−')
const pt = (p: Pt) => `$(${minus(p.x)}, ${minus(p.y)})$`

export const onLine = (l: GLine, x: number, y: number) => (l.x !== undefined ? x === l.x : Math.abs((l.m ?? 0) * x + (l.c ?? 0) - y) < 1e-9)

/** المستقيم المار بنقطتين (يلي رسمه الطالب) */
const through = (a: Pt, b: Pt, color: string): GLine =>
  a.x === b.x ? { eq: '', x: a.x, color, dashed: true } : { eq: '', m: (b.y - a.y) / (b.x - a.x), c: a.y - ((b.y - a.y) / (b.x - a.x)) * a.x, color, dashed: true }

/** نقطتين صحيحتين على المستقيم ضمن المعلم (الأقرب للمبدأ) — للجواب وللشرح */
export const twoPoints = (l: GLine, r: number): Pt[] => {
  if (l.x !== undefined) return [{ x: l.x, y: 0 }, { x: l.x, y: l.x === 0 ? 1 : 2 }]
  const all: Pt[] = []
  for (let x = -r; x <= r; x++) {
    const y = (l.m ?? 0) * x + (l.c ?? 0)
    if (Number.isInteger(Math.round(y * 1e9) / 1e9) && Math.abs(y) <= r) all.push({ x, y: Math.round(y) })
  }
  all.sort((a, b) => Math.abs(a.x) + Math.abs(a.y) - (Math.abs(b.x) + Math.abs(b.y)))
  const first = all[0]
  // التانية أبعد شوي عن الأولى كرمال الرسم يبيّن
  const second = all.slice(1).sort((a, b) => Math.abs(b.x - first.x) - Math.abs(a.x - first.x)).find((p) => Math.abs(p.x - first.x) <= 3) ?? all[1]
  return [first, second]
}

// «ارسم في معلم متجانس»: متل المسألة بالورقة، الطالب بيرسم بإيدو.
// مستقيم = يكبس نقطتين عليه، نقطة (متل التقاطع) = كبسة وحدة. كل مهمة إلها درجتها، والغلط بيخسّر هالمهمة بس.
export default function PlotItem({ item, onDone, onProgress }: { item: Plot; onDone: (perfect: boolean) => void; onProgress?: (p: number) => void }) {
  const t = useT()
  const r = item.range ?? 5
  const [done, setDone] = useState<Done[]>([])
  const [picks, setPicks] = useState<Pt[]>([])
  const [feedback, setFeedback] = useState<null | boolean>(null)
  const endRef = useRef<HTMLDivElement>(null)
  const index = done.length - (feedback === null ? 0 : 1)
  const task = item.tasks[index]
  const given = item.given?.lines.length ?? 0

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [done.length])

  // كل شي مرسوم لهلأ: المعطى + المستقيمات المطلوبة يلي خلصت (الصح بلونه، والغلط متقطّع أحمر مع الصح)
  const graph = useMemo(() => {
    const lines: GLine[] = [...(item.given?.lines ?? [])]
    const points: GPoint[] = [...(item.given?.points ?? [])]
    let k = given
    item.tasks.forEach((tk, i) => {
      const d = done[i]
      if (!d) return
      if (tk.do === 'line') {
        const color = LINE_COLORS[k++ % LINE_COLORS.length]
        if (!d.ok && d.picks.length === 2) lines.push(through(d.picks[0], d.picks[1], 'var(--bad)'))
        lines.push({ ...tk.line, color })
      } else points.push({ x: tk.x, y: tk.y, label: tk.label })
    })
    return { lines, points, range: r, x: item.given?.x, y: item.given?.y, curves: item.given?.curves }
  }, [item, done, given, r])

  const pick = (x: number, y: number) => {
    if (!task || feedback !== null) return
    // نفس النقطة مرة تانية = إلغاؤها
    if (picks.some((p) => p.x === x && p.y === y)) return setPicks(picks.filter((p) => p.x !== x || p.y !== y))
    const next = [...picks, { x, y }]
    const need = task.do === 'line' ? 2 : 1
    if (next.length < need) return setPicks(next)
    const ok = task.do === 'line' ? next.every((p) => onLine(task.line, p.x, p.y)) : next[0].x === task.x && next[0].y === task.y
    setPicks([])
    setDone((d) => [...d, { picks: next, ok }])
    setFeedback(ok)
  }
  // «لا أعرف»: المهمة غلط، والصح بينرسم
  const reveal = () => {
    setPicks([])
    setDone((d) => [...d, { picks: [], ok: false, gave: true }])
    setFeedback(false)
  }
  const advance = () => {
    setFeedback(null)
    onProgress?.(done.length / item.tasks.length)
    if (done.length >= item.tasks.length) onDone(done.every((d) => d.ok))
  }

  // النقاط الحالية + نقاط المهمة الغلط الأخيرة (حمرا) لحد ما يكمّل
  const shownPicks = feedback === false ? done[done.length - 1].picks.map((p) => ({ ...p, bad: true })) : picks

  return (
    <ItemShell
      onReveal={task ? reveal : undefined}
      bottom={
        feedback !== null &&
        task && (
          <Feedback
            ok={feedback}
            page={item.page}
            mark={task.mark}
            why={task.why ?? item.why}
            explain={task.explain ?? autoExplain(task, item, r)}
            answer={answerOf(task, r, t)}
            revealed={!!done[index]?.gave}
            onNext={advance}
          />
        )
      }
    >
      <ItemHead item={item} />
      <Printed>
      <p className="mb-4 rounded-2xl bg-card p-4 text-[17px] leading-[1.95] font-bold shadow-sheet-card">
        {item.q.split('\n').map((line, i) => (
          <MathText key={i} text={line} className="block" />
        ))}
        <span className="mt-1 block text-[15px] text-ink-3">{t('lesson.required')}</span>
      </p>
      </Printed>

      <ol className="mb-3 flex flex-col gap-2">
        {item.tasks.map((tk, i) => {
          if (i > index) return null
          const d = done[i]
          const active = i === index && feedback === null
          return (
            <li key={i} className={cn('flex items-start gap-2 rounded-xl px-3 py-2', active && 'bg-soft ring-2 ring-primary/30')}>
              <span className="text-[17px] font-black text-primary">{i + 1})</span>
              <div className="flex-1">
                <p className="text-[17px] leading-[1.8] font-bold">
                  <MathText text={tk.q} />
                </p>
                {active && <p className="text-[13px] font-bold text-ink-3">{t(tk.do === 'line' ? 'lesson.plotLine' : 'lesson.plotPoint')}</p>}
              </div>
              <span className="flex shrink-0 items-center gap-1 pt-1 text-xs font-bold text-ink-3">
                {tk.tag && <span className="rounded-full bg-ink/6 px-2 py-0.5">{t(TAG_LABEL[tk.tag])}</span>}
                <span
                  className={cn(
                    'rounded-full px-2 py-0.5',
                    d?.ok && 'bg-good-soft text-good',
                    d && !d.ok && 'bg-bad-soft text-bad line-through',
                    !d && 'border border-ink/15',
                  )}
                >
                  {tk.mark}
                </span>
              </span>
            </li>
          )
        })}
      </ol>

      <Card className="px-2 py-2">
        <GraphSvg graph={graph} picks={shownPicks} onPick={feedback === null && task ? pick : undefined} className="mx-auto max-w-[340px]" />
        <GraphLegend graph={graph} />
      </Card>
      <div ref={endRef} />
    </ItemShell>
  )
}

function answerOf(task: PlotTask, r: number, t: ReturnType<typeof useT>) {
  if (task.do === 'point') return <MathText text={pt(task)} />
  const [a, b] = twoPoints(task.line, r)
  return (
    <>
      {t('lesson.lineThrough')} <MathText text={pt(a)} /> {t('lesson.and')} <MathText text={pt(b)} />
    </>
  )
}

/** شرح تلقائي: المستقيم مع نقطتين منه، أو النقطة مع المستقيمات المعطاة/المرسومة */
function autoExplain(task: PlotTask, item: Plot, r: number): Explain {
  if (task.do === 'line') {
    const [a, b] = twoPoints(task.line, r)
    const steps =
      task.line.x !== undefined
        ? [`$x = ${minus(task.line.x)}$`]
        : [`$x = ${minus(a.x)}$ ⇒ $y = ${minus(a.y)}$`, `$x = ${minus(b.x)}$ ⇒ $y = ${minus(b.y)}$`]
    return { kind: 'graph', steps, graph: { lines: [{ ...task.line }], points: [a, b], range: r, x: item.given?.x, y: item.given?.y } }
  }
  const lines = [...(item.given?.lines ?? []), ...item.tasks.flatMap((x) => (x.do === 'line' ? [x.line] : []))]
  const all = lines.every((l) => onLine(l, task.x, task.y))
  return {
    kind: 'graph',
    graph: { lines, range: r, x: item.given?.x, y: item.given?.y },
    ...(all ? { meet: [task.x, task.y] as [number, number] } : { graph: { lines, points: [{ x: task.x, y: task.y, label: task.label }], range: r, x: item.given?.x, y: item.given?.y } }),
    result: pt(task),
  }
}
