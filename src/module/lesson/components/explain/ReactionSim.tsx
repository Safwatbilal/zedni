import { motion } from 'framer-motion'
import type { Reaction } from '../../types'
import MathText from '../MathText'

// محاكاة تفاعل كيميائي (طلب الأستاذ): الذرّات كرات ملوّنة، كل جزيء كتلة فوق صيغته.
// الذرّات بتطلع من جزيئات المتفاعلات وبتمشي لأماكنها بجزيئات النواتج، وبتعيد بحلقة،
// فالطالب بيشوف شو صار (اتّحاد، تفكّك، إزاحة، تبادل) وبيسمّيه.

const COLORS: Record<string, [string, string]> = {
  H: ['#ffffff', '#1d1d1f'],
  O: ['#e2463a', '#ffffff'],
  C: ['#3b3b3f', '#ffffff'],
  N: ['#3f6fd8', '#ffffff'],
  Cl: ['#3f9a30', '#ffffff'],
  Br: ['#8c2f1d', '#ffffff'],
  I: ['#6b3fa0', '#ffffff'],
  S: ['#f2c230', '#1d1d1f'],
  P: ['#f08a24', '#1d1d1f'],
  Na: ['#9b59d0', '#ffffff'],
  K: ['#7d3cbf', '#ffffff'],
  Ca: ['#c8a878', '#1d1d1f'],
  Mg: ['#b7c4a0', '#1d1d1f'],
  Ba: ['#d6b25e', '#1d1d1f'],
  Al: ['#b9bec6', '#1d1d1f'],
  Zn: ['#8aa0b8', '#1d1d1f'],
  Fe: ['#b5652b', '#ffffff'],
  Cu: ['#c8743c', '#ffffff'],
  Ag: ['#d9dde2', '#1d1d1f'],
  Pb: ['#6f7480', '#ffffff'],
  Hg: ['#a9afb8', '#1d1d1f'],
  Au: ['#e5b93a', '#1d1d1f'],
}
const colorOf = (s: string): [string, string] => COLORS[s] ?? ['#dd451d', '#ffffff']
const R = (s: string) => (s === 'H' ? 9 : s.length === 2 || s === 'K' ? 13 : 11)

const W = 360
const H = 112

type Pt = { x: number; y: number }

/** أماكن ذرّات جزيء حول مركزه: صف وحدة لـ 3 وأقل، صفّين للأكتر */
function cluster(atoms: string[], cx: number, cy: number): Pt[] {
  const n = atoms.length
  const step = 19
  if (n <= 3) return atoms.map((_, i) => ({ x: cx + (i - (n - 1) / 2) * step, y: cy }))
  const top = Math.ceil(n / 2)
  return atoms.map((_, i) => {
    const row = i < top ? 0 : 1
    const k = row === 0 ? i : i - top
    const count = row === 0 ? top : n - top
    return { x: cx + (k - (count - 1) / 2) * step, y: cy + (row ? 9 : -9) }
  })
}

/** مراكز الجزيئات بالتساوي على مجال [a, b] */
const centers = (count: number, a: number, b: number) => Array.from({ length: count }, (_, i) => a + ((i + 0.5) * (b - a)) / count)

export function ReactionSim({ reaction, className }: { reaction: Reaction; className?: string }) {
  // SVG بإحداثيات من اليسار لليمين متل المعادلة: المتفاعلات يسار والنواتج يمين
  const lc = centers(reaction.left.length, 8, W / 2 - 22)
  const rc = centers(reaction.right.length, W / 2 + 22, W - 8)
  const cy = H / 2 + 4
  const from: { s: string; p: Pt; used: boolean }[] = reaction.left.flatMap((m, i) => cluster(m.atoms, lc[i], cy).map((p, k) => ({ s: m.atoms[k], p, used: false })))
  // كل ذرّة بالنواتج بتاخد أول ذرّة من نفس العنصر بالمتفاعلات
  const moves = reaction.right.flatMap((m, i) =>
    cluster(m.atoms, rc[i], cy).map((to, k) => {
      const s = m.atoms[k]
      const src = from.find((a) => !a.used && a.s === s)
      if (src) src.used = true
      return { s, a: src?.p ?? to, b: to }
    }),
  )
  const dur = 5
  const times = [0, 0.2, 0.45, 0.7, 1]
  return (
    <div className={className} dir="ltr">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-2xl bg-surface ring-1 ring-rule" role="img" aria-label="محاكاة التفاعل">
        {/* السهم وفوقه شرط التفاعل */}
        <line x1={W / 2 - 14} y1={cy} x2={W / 2 + 12} y2={cy} stroke="var(--fig-ink, #1d1d1f)" strokeWidth={2} />
        <path d={`M ${W / 2 + 12} ${cy - 5} L ${W / 2 + 19} ${cy} L ${W / 2 + 12} ${cy + 5} Z`} fill="var(--fig-ink, #1d1d1f)" />
        {reaction.over && (
          <text x={W / 2 + 2} y={cy - 12} textAnchor="middle" fontSize={11} fontWeight={700} fill="#dd451d">
            {reaction.over}
          </text>
        )}
        {/* الذرّات المتحرّكة */}
        {moves.map((m, i) => {
          const [bg, fg] = colorOf(m.s)
          return (
            <motion.g
              key={i}
              initial={{ x: m.a.x, y: m.a.y }}
              animate={{ x: [m.a.x, m.a.x, (m.a.x + m.b.x) / 2, m.b.x, m.b.x], y: [m.a.y, m.a.y, (m.a.y + m.b.y) / 2 - 24, m.b.y, m.b.y] }}
              transition={{ duration: dur, times, repeat: Infinity, ease: 'easeInOut' }}
            >
              <circle r={R(m.s)} fill={bg} stroke="#1d1d1f" strokeOpacity={0.35} strokeWidth={1.2} />
              <text textAnchor="middle" dy="0.35em" fontSize={m.s.length === 2 ? 9 : 10} fontWeight={800} fill={fg}>
                {m.s}
              </text>
            </motion.g>
          )
        })}
      </svg>
      {/* الصيغ تحت الكتل */}
      <div className="relative mt-1 h-7 text-[13px] font-bold text-ink-2">
        {reaction.left.map((m, i) => (
          <span key={`l${i}`} className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: `${(lc[i] / W) * 100}%` }}>
            <MathText text={`$${m.f}$`} />
          </span>
        ))}
        {reaction.right.map((m, i) => (
          <span key={`r${i}`} className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: `${(rc[i] / W) * 100}%` }}>
            {reaction.hideRight ? '؟' : <MathText text={`$${m.f}$`} />}
          </span>
        ))}
      </div>
    </div>
  )
}
