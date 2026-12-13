import { useId } from 'react'
import { cn } from '@/lib/utils'
import type { Explain, Graph } from '../../types'
import MathText from '../MathText'
import { Card, Conclusion, Reveal } from './parts'

// معلم متجانس بمستقيمات ونقاط (كتاب الجبر ص 68 – 72): (d₁) أزرق و (d₂) أحمر متل الكتاب.

export const LINE_COLORS = ['#2f6fb5', '#d9441e', '#3a9a3a']

const minus = (n: number) => String(n).replace('-', '−')

/** محور: [من، لـ، الخطوة] */
type Axis = [number, number, number]

/** نقطة لمسار ناعم (Catmull-Rom) أو منكسر */
function pathOf(pts: [number, number][], smooth: boolean) {
  if (!smooth || pts.length < 3) return pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ')
  let d = `M${pts[0][0]} ${pts[0][1]}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[i + 2] ?? p2
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += ` C${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${p2[0]} ${p2[1]}`
  }
  return d
}

/** رسم المعلم: upto = كم مستقيم ينرسم، meet = نقطة تقاطع منضوّية، guides = خطوط القراءة المتقطعة */
export function GraphSvg({
  graph,
  upto,
  meet,
  guides,
  small,
  className,
  onPick,
  picks,
}: {
  graph: Graph
  upto?: number
  meet?: [number, number]
  guides?: { x: number; y: number }[]
  small?: boolean
  className?: string
  /** شبكة تفاعلية: الكبسة بتتقرّب لأقرب نقطة من الشبكة */
  onPick?: (x: number, y: number) => void
  /** نقاط كبسها الطالب (حلقات) */
  picks?: { x: number; y: number; bad?: boolean }[]
}) {
  const clip = useId()
  const r = graph.range ?? 5
  const ax: Axis = graph.x ?? [-r, r, 1]
  const ay: Axis = graph.y ?? [-r, r, 1]
  const S = 300
  const pad = 16
  const W = S - 2 * pad
  const X = (x: number) => pad + ((x - ax[0]) / (ax[1] - ax[0])) * W
  const Y = (y: number) => pad + ((ay[1] - y) / (ay[1] - ay[0])) * W
  const tk = (a: Axis) => {
    const out: number[] = []
    for (let v = Math.ceil(a[0] / a[2]) * a[2]; v <= a[1] + 1e-9; v += a[2]) out.push(Math.round(v * 1e6) / 1e6)
    return out
  }
  const tx = tk(ax)
  const ty = tk(ay)
  const every = (n: number) => (n > 13 ? 2 : 1)
  // المحاور عند الصفر لو داخل المجال، وإلا عالطرف
  const x0 = ax[0] <= 0 && ax[1] >= 0 ? 0 : ax[0]
  const y0 = ay[0] <= 0 && ay[1] >= 0 ? 0 : ay[0]
  const shown = graph.lines.slice(0, upto ?? graph.lines.length)
  const span = ax[1] - ax[0]
  return (
    <svg
      viewBox={`0 0 ${S} ${S}`}
      className={cn('w-full', onPick && 'cursor-pointer touch-manipulation', className)}
      direction="ltr"
      onClick={
        onPick &&
        ((ev) => {
          const b = ev.currentTarget.getBoundingClientRect()
          const sx = ((ev.clientX - b.left) / b.width) * S
          const sy = ((ev.clientY - b.top) / b.height) * S
          const vx = ax[0] + ((sx - pad) / W) * (ax[1] - ax[0])
          const vy = ay[1] - ((sy - pad) / W) * (ay[1] - ay[0])
          const x = Math.round(Math.round(vx / ax[2]) * ax[2] * 1e6) / 1e6
          const y = Math.round(Math.round(vy / ay[2]) * ay[2] * 1e6) / 1e6
          if (x >= ax[0] && x <= ax[1] && y >= ay[0] && y <= ay[1]) onPick(x, y)
        })
      }
    >
      <defs>
        <clipPath id={clip}>
          <rect x={pad} y={pad} width={W} height={W} />
        </clipPath>
      </defs>
      <g stroke="var(--fig-grid)" strokeWidth={1}>
        {tx.map((t) => (
          <line key={`x${t}`} x1={X(t)} y1={pad} x2={X(t)} y2={S - pad} />
        ))}
        {ty.map((t) => (
          <line key={`y${t}`} x1={pad} y1={Y(t)} x2={S - pad} y2={Y(t)} />
        ))}
      </g>
      <line x1={pad} y1={Y(y0)} x2={S - pad + 6} y2={Y(y0)} stroke="var(--fig-mute)" strokeWidth={1.6} />
      <line x1={X(x0)} y1={S - pad} x2={X(x0)} y2={pad - 6} stroke="var(--fig-mute)" strokeWidth={1.6} />
      {!small && (
        <g fontSize={10} fontWeight={700} fill="var(--fig-axis)" textAnchor="middle">
          {tx
            .filter((t, i) => t !== x0 && i % every(tx.length) === 0)
            .map((t) => (
              <text key={`lx${t}`} x={X(t)} y={Y(y0) + 13}>
                {minus(t)}
              </text>
            ))}
          {ty
            .filter((t, i) => t !== y0 && i % every(ty.length) === 0)
            .map((t) => (
              <text key={`ly${t}`} x={X(x0) - 9} y={Y(t) + 3.5} textAnchor="end">
                {minus(t)}
              </text>
            ))}
        </g>
      )}
      {x0 === 0 && y0 === 0 && (
        <text x={X(0) - 8} y={Y(0) + 13} fontSize={11} fontWeight={800} fill="var(--fig-mute)" textAnchor="middle">
          O
        </text>
      )}
      <text x={S - pad} y={Y(y0) - 6} fontSize={12} fontWeight={800} fill="var(--fig-mute)">
        x
      </text>
      <text x={X(x0) + 6} y={pad + 4} fontSize={12} fontWeight={800} fill="var(--fig-mute)">
        y
      </text>
      <g clipPath={`url(#${clip})`}>
        {shown.map((l, i) => {
          const color = l.color ?? LINE_COLORS[i % LINE_COLORS.length]
          const [x1, y1, x2, y2] =
            l.x !== undefined
              ? [X(l.x), pad, X(l.x), S - pad]
              : [X(ax[0] - span), Y((l.m ?? 0) * (ax[0] - span) + (l.c ?? 0)), X(ax[1] + span), Y((l.m ?? 0) * (ax[1] + span) + (l.c ?? 0))]
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={color}
              strokeWidth={small ? 4 : 3}
              strokeDasharray={l.dashed ? '8 7' : undefined}
              strokeLinecap="round"
              className="animate-[pop_0.35s_ease-out]"
            />
          )
        })}
        {(graph.curves ?? []).map((c, i) => (
          <path
            key={`c${i}`}
            d={pathOf(
              c.pts.map(([x, y]) => [X(x), Y(y)]),
              !!c.smooth,
            )}
            fill="none"
            stroke={c.color ?? '#d9441e'}
            strokeWidth={small ? 4 : 3}
            strokeLinejoin="round"
            strokeLinecap="round"
            className="animate-[pop_0.35s_ease-out]"
          />
        ))}
      </g>
      {(guides ?? []).map((g, i) => (
        <path
          key={`g${i}`}
          d={`M${X(g.x)} ${Y(y0)} L${X(g.x)} ${Y(g.y)} L${X(x0)} ${Y(g.y)}`}
          fill="none"
          stroke="#3a9a3a"
          strokeWidth={2}
          strokeDasharray="5 5"
          className="animate-[pop_0.35s_ease-out]"
        />
      ))}
      {(graph.points ?? []).map((p, i) => (
        <g key={i}>
          <circle cx={X(p.x)} cy={Y(p.y)} r={4.5} fill="var(--fig-ink)" />
          {p.label && (
            <text x={X(p.x) + 7} y={Y(p.y) - 7} fontSize={13} fontWeight={800} fill="var(--fig-ink)">
              {p.label}
            </text>
          )}
        </g>
      ))}
      {onPick &&
        tx.flatMap((x) => ty.map((y) => <circle key={`${x},${y}`} cx={X(x)} cy={Y(y)} r={1.8} fill="var(--fig-dot)" />))}
      {(picks ?? []).map((p, i) => (
        <circle
          key={`p${i}`}
          cx={X(p.x)}
          cy={Y(p.y)}
          r={6.5}
          fill={p.bad ? 'var(--bad)' : 'var(--color-primary)'}
          stroke="white"
          strokeWidth={2}
          className="animate-[pop_0.2s_ease-out]"
        />
      ))}
      {meet && (
        <g className="animate-[pop_0.35s_ease-out]">
          <circle cx={X(meet[0])} cy={Y(meet[1])} r={9} fill="none" stroke="#3a9a3a" strokeWidth={3} />
          <circle cx={X(meet[0])} cy={Y(meet[1])} r={4.5} fill="#3a9a3a" />
          <text x={X(meet[0]) + 11} y={Y(meet[1]) + 18} fontSize={13} fontWeight={800} fill="#3a9a3a">
            ({minus(meet[0])}, {minus(meet[1])})
          </text>
        </g>
      )}
    </svg>
  )
}

/** أسماء المستقيمات بلونها تحت الرسم */
export function GraphLegend({ graph, upto }: { graph: Graph; upto?: number }) {
  return (
    <div className="mt-1 flex flex-wrap justify-center gap-x-4 gap-y-1">
      {graph.lines.slice(0, upto ?? graph.lines.length).map((l, i) => l.eq && (
        <span key={i} className="text-[17px] font-bold" style={{ color: l.color ?? LINE_COLORS[i % LINE_COLORS.length] }}>
          <MathText text={l.eq} />
        </span>
      ))}
    </div>
  )
}

/** الشكل المرافق لنص السؤال */
export function ItemGraph({ graph }: { graph: Graph }) {
  return (
    <Card className="mb-4 px-3 py-3">
      <GraphSvg graph={graph} className="mx-auto max-w-[300px]" />
      {graph.lines.some((l) => l.eq) && <GraphLegend graph={graph} />}
    </Card>
  )
}

type G = Extract<Explain, { kind: 'graph' }>

export const graphFrames = (e: G) => (e.steps?.length ?? 0) + Math.max(1, e.graph.lines.length) + (e.meet || e.result || e.guides ? 1 : 0)

export function GraphView({ e, f }: { e: G; f: number }) {
  const steps = e.steps ?? []
  const lineF = f - steps.length
  const upto = Math.min(e.graph.lines.length, lineF + 1)
  const end = lineF >= Math.max(1, e.graph.lines.length)
  return (
    <div className="flex flex-col gap-2.5">
      {steps.slice(0, f + 1).map((l, i) => (
        <Card key={i} className="animate-[pop_0.25s_ease-out] text-center text-[19px] leading-[2] font-bold">
          <MathText text={l} />
        </Card>
      ))}
      <Reveal show={lineF >= 0}>
        <Card className="px-3 py-3">
          <GraphSvg graph={e.graph} upto={upto} meet={end ? e.meet : undefined} guides={end ? e.guides : undefined} className="mx-auto max-w-[300px]" />
          <GraphLegend graph={e.graph} upto={upto} />
        </Card>
      </Reveal>
      <Conclusion show={end && !!(e.meet || e.result)} ok>
        <MathText text={e.result ?? (e.meet ? `$(${minus(e.meet[0])}, ${minus(e.meet[1])})$` : '')} />
      </Conclusion>
    </div>
  )
}
