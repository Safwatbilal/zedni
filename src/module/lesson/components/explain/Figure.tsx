import type { Explain, Figure } from '../../types'
import MathText from '../MathText'
import { Card, Conclusion } from './parts'

// شكل هندسي متل رسومات كتاب الهندسة: نقاط بأسماء، قطع، دوائر، زوايا (مع مربع القائمة)، وتلوين.
// الإحداثيات حرّة (y لفوق)، والرسم بيتقيّس لحاله على عرض الكرت.

const INK = 'var(--fig-ink)'
const HL = '#d9441e'
const BAD = 'var(--bad)'
const GOOD = 'var(--good-strong)'

type P = { x: number; y: number }

/** مفتاح العنصر: 'AB' قطعة، 'A' نقطة، '∠BAC' زاوية — والقطعة 'AB' هي نفسها 'BA' */
export const sameKey = (a: string, b: string) => a === b || (a.length === 2 && b.length === 2 && !a.startsWith('∠') && a[0] === b[1] && a[1] === b[0]) || (a.startsWith('∠') && b.startsWith('∠') && a.length === 4 && b.length === 4 && a[2] === b[2] && a[1] === b[3] && a[3] === b[1])

export function FigureSvg({
  fig,
  hl,
  bad,
  good,
  className,
  onPick,
  pickable,
}: {
  fig: Figure
  hl?: string[]
  /** عناصر كبسها الطالب غلط (أحمر متقطّع) */
  bad?: string[]
  /** عناصر صح (أخضر): أجوبة المهمات يلي خلصت */
  good?: string[]
  className?: string
  /** شكل تفاعلي: الكبسة بترجع مفتاح العنصر */
  onPick?: (key: string) => void
  pickable?: 'segment' | 'point' | 'angle'
}) {
  const pts = new Map(fig.points.map((p) => [p.id, p]))
  const get = (id: string): P => pts.get(id) ?? { x: 0, y: 0 }
  const radius = (c: NonNullable<Figure['circles']>[number]) =>
    c.r ?? (c.through ? Math.hypot(get(c.through).x - get(c.center).x, get(c.through).y - get(c.center).y) : 1)

  // حدود الشكل (النقاط + الدوائر)
  const xs: number[] = []
  const ys: number[] = []
  fig.points.forEach((p) => (xs.push(p.x), ys.push(p.y)))
  ;(fig.circles ?? []).forEach((c) => {
    const o = get(c.center)
    const r = radius(c)
    xs.push(o.x - r, o.x + r)
    ys.push(o.y - r, o.y + r)
  })
  const minX = Math.min(...xs)
  const maxX = Math.max(...xs)
  const minY = Math.min(...ys)
  const maxY = Math.max(...ys)
  const W = 300
  const pad = 30
  const k = Math.min((W - 2 * pad) / Math.max(maxX - minX, 1e-6), (W - 2 * pad) / Math.max(maxY - minY, 1e-6))
  const H = Math.max(140, (maxY - minY) * k + 2 * pad)
  const ox = (W - (maxX - minX) * k) / 2
  const oy = (H - (maxY - minY) * k) / 2
  const X = (x: number) => ox + (x - minX) * k
  const Y = (y: number) => H - oy - (y - minY) * k
  const S = (p: P) => ({ x: X(p.x), y: Y(p.y) })

  // مركز الشكل: الأسماء والأطوال بتنحط لبرّا
  const cx = fig.points.reduce((s, p) => s + p.x, 0) / fig.points.length
  const cy = fig.points.reduce((s, p) => s + p.y, 0) / fig.points.length
  const C = S({ x: cx, y: cy })
  const has = (list: string[] | undefined, key: string) => !!list?.some((h) => sameKey(h, key))
  const isHl = (key: string) => has(hl, key) || has(bad, key) || has(good, key)
  /** لون العنصر المضوّي: غلط أحمر، صح أخضر، وإلا لون الشرح */
  const tone = (key: string) => (has(bad, key) ? BAD : has(good, key) ? GOOD : HL)
  const segKey = (a: string, b: string) => [a + b, b + a]

  const DIRS: Record<string, [number, number]> = { n: [0, -1], s: [0, 1], e: [1, 0], w: [-1, 0], ne: [0.7, -0.7], nw: [-0.7, -0.7], se: [0.7, 0.7], sw: [-0.7, 0.7] }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className ?? 'w-full'} direction="ltr">
      {(fig.fills ?? []).map((f, i) => (
        <polygon key={`f${i}`} points={f.pts.map((id) => `${S(get(id)).x},${S(get(id)).y}`).join(' ')} fill={f.color ?? 'var(--fig-face)'} style={{ opacity: 'var(--fig-fill-opacity)' }} />
      ))}
      {(fig.circles ?? []).map((c, i) => {
        const o = S(get(c.center))
        return (
          <circle
            key={`c${i}`}
            cx={o.x}
            cy={o.y}
            r={radius(c) * k}
            fill="none"
            stroke={isHl(`○${c.center}`) ? tone(`○${c.center}`) : INK}
            strokeWidth={isHl(`○${c.center}`) ? 3 : 1.8}
            strokeDasharray={c.dashed ? '6 5' : undefined}
          />
        )
      })}
      {(fig.segments ?? []).map((s, i) => {
        const a = S(get(s.from))
        const b = S(get(s.to))
        const on = segKey(s.from, s.to).some(isHl)
        const tc = tone(s.from + s.to)
        const isBad = has(bad, s.from + s.to)
        const mx = (a.x + b.x) / 2
        const my = (a.y + b.y) / 2
        // اتجاه عمودي لبرّا الشكل
        let nx = -(b.y - a.y)
        let ny = b.x - a.x
        const len = Math.hypot(nx, ny) || 1
        nx /= len
        ny /= len
        if ((mx - C.x) * nx + (my - C.y) * ny < 0) (nx = -nx), (ny = -ny)
        const tx = (b.x - a.x) / len
        const ty = (b.y - a.y) / len
        return (
          <g key={`s${i}`}>
            <line
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke={on ? tc : (s.color ?? INK)}
              strokeWidth={on ? 3.5 : 2}
              strokeDasharray={s.dashed || isBad ? '6 5' : undefined}
              strokeLinecap="round"
            />
            {s.mark &&
              Array.from({ length: s.mark }, (_, j) => {
                const off = (j - (s.mark! - 1) / 2) * 5
                const px = mx + tx * off
                const py = my + ty * off
                return <line key={j} x1={px - nx * 6} y1={py - ny * 6} x2={px + nx * 6} y2={py + ny * 6} stroke={INK} strokeWidth={1.6} />
              })}
            {s.label && (
              <text x={mx + nx * 15} y={my + ny * 15 + 4} textAnchor="middle" fontSize={13} fontWeight={800} fill={on ? tc : 'var(--fig-mute)'}>
                {s.label}
              </text>
            )}
          </g>
        )
      })}
      {(fig.angles ?? []).map((an, i) => {
        const o = S(get(an.at))
        const p1 = S(get(an.from))
        const p2 = S(get(an.to))
        const u1 = { x: p1.x - o.x, y: p1.y - o.y }
        const u2 = { x: p2.x - o.x, y: p2.y - o.y }
        const l1 = Math.hypot(u1.x, u1.y) || 1
        const l2 = Math.hypot(u2.x, u2.y) || 1
        const d1 = { x: u1.x / l1, y: u1.y / l1 }
        const d2 = { x: u2.x / l2, y: u2.y / l2 }
        const ak = isHl(`∠${an.from}${an.at}${an.to}`) ? `∠${an.from}${an.at}${an.to}` : `∠${an.at}`
        const on = isHl(ak)
        const color = on ? tone(ak) : (an.color ?? 'var(--ink-blue)')
        const bis = { x: d1.x + d2.x, y: d1.y + d2.y }
        const bl = Math.hypot(bis.x, bis.y) || 1
        if (an.right) {
          const r = 11
          const q1 = { x: o.x + d1.x * r, y: o.y + d1.y * r }
          const q2 = { x: o.x + d2.x * r, y: o.y + d2.y * r }
          const q3 = { x: q1.x + d2.x * r, y: q1.y + d2.y * r }
          return <path key={`a${i}`} d={`M${q1.x} ${q1.y} L${q3.x} ${q3.y} L${q2.x} ${q2.y}`} fill="none" stroke={color} strokeWidth={on ? 2.6 : 1.8} />
        }
        const r = 20
        const cross = d1.x * d2.y - d1.y * d2.x
        return (
          <g key={`a${i}`}>
            <path
              d={`M${o.x + d1.x * r} ${o.y + d1.y * r} A${r} ${r} 0 0 ${cross > 0 ? 1 : 0} ${o.x + d2.x * r} ${o.y + d2.y * r}`}
              fill={on ? color : 'var(--ink-blue)'}
              fillOpacity={on ? 0.15 : 0.12}
              stroke={color}
              strokeWidth={on ? 2.6 : 1.8}
            />
            {an.label && (
              <text x={o.x + (bis.x / bl) * 34} y={o.y + (bis.y / bl) * 34 + 4} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={color}>
                {an.label}
              </text>
            )}
          </g>
        )
      })}
      {fig.points
        .filter((p) => !p.hide)
        .map((p) => {
          const s = S(p)
          let dx = s.x - C.x
          let dy = s.y - C.y
          if (p.at) [dx, dy] = DIRS[p.at]
          const dl = Math.hypot(dx, dy) || 1
          const on = isHl(p.id)
          const pc = tone(p.id)
          return (
            <g key={p.id}>
              <circle cx={s.x} cy={s.y} r={on ? 4.5 : 3} fill={on ? pc : INK} />
              <text x={s.x + (dx / dl) * 14} y={s.y + (dy / dl) * 14 + 5} textAnchor="middle" fontSize={15} fontWeight={800} fill={on ? pc : INK}>
                {p.label ?? p.id}
              </text>
            </g>
          )
        })}
      {onPick &&
        pickable === 'segment' &&
        (fig.segments ?? []).map((sg, i) => {
          const a = S(get(sg.from))
          const b = S(get(sg.to))
          return (
            <line
              key={`hs${i}`}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke="transparent"
              strokeWidth={22}
              className="cursor-pointer"
              onClick={() => onPick(sg.from + sg.to)}
            />
          )
        })}
      {onPick &&
        pickable === 'point' &&
        fig.points
          .filter((p) => !p.hide)
          .map((p) => <circle key={`hp${p.id}`} cx={S(p).x} cy={S(p).y} r={16} fill="transparent" className="cursor-pointer" onClick={() => onPick(p.id)} />)}
      {onPick &&
        pickable === 'angle' &&
        (fig.angles ?? []).map((an, i) => {
          const o = S(get(an.at))
          return <circle key={`ha${i}`} cx={o.x} cy={o.y} r={26} fill="transparent" className="cursor-pointer" onClick={() => onPick(`∠${an.from}${an.at}${an.to}`)} />
        })}
      {(fig.texts ?? []).map((t, i) => (
        <text key={`t${i}`} x={X(t.x)} y={Y(t.y)} textAnchor="middle" fontSize={13} fontWeight={700} fill="var(--fig-mute)">
          {t.text}
        </text>
      ))}
    </svg>
  )
}

/** الشكل المرافق لنص السؤال */
export function ItemFigure({ fig }: { fig: Figure }) {
  return (
    <Card className="mb-4 px-3 py-3">
      <FigureSvg fig={fig} className="mx-auto w-full max-w-[320px]" />
    </Card>
  )
}

type F = Extract<Explain, { kind: 'figure' }>

export const figureFrames = (e: F) => Math.max(1, e.steps.length) + (e.result ? 1 : 0)

/** شرح على الشكل: كل إطار سطر جديد وبيضوّي جزء من الشكل (hl) */
export function FigureView({ e, f }: { e: F; f: number }) {
  const step = e.steps[Math.min(f, e.steps.length - 1)]
  const end = f >= e.steps.length
  return (
    <div className="flex flex-col gap-2.5">
      <Card className="px-3 py-3">
        <FigureSvg fig={e.figure} hl={end ? e.hl : step?.hl} className="mx-auto w-full max-w-[320px]" />
      </Card>
      {e.steps.slice(0, f + 1).map((s, i) => (
        <Card key={i} className="animate-[pop_0.25s_ease-out] text-center text-[18px] leading-[2] font-bold">
          <MathText text={s.text} />
        </Card>
      ))}
      <Conclusion show={end && !!e.result} ok>
        <MathText text={e.result ?? ''} />
      </Conclusion>
    </div>
  )
}
