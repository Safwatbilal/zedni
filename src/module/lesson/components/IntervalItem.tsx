import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import type { Explain, Item } from '../types'
import { Card } from './explain/parts'
import Feedback from './Feedback'
import MathText from './MathText'
import { ItemHead, Printed, ItemShell } from './shared'

type Interval = Extract<Item, { kind: 'interval' }>
type Done = { pick: number; ok: boolean; gave?: boolean }

// «مثّل حلول المتراجحة على مستقيم الأعداد» متل الورقة، الطالب بيرسم بإيدو:
//   1) يكبس العدد على المستقيم  2) يكبس جهة الحلول (يمين / يسار)  3) يختار القوس (مغلق / مفتوح)
// كل مهمة إلها درجتها، والغلط بيخسّر هالمهمة بس.
const TASKS = ['interval.point', 'interval.side', 'interval.bracket'] as const

export default function IntervalItem({ item, onDone, onProgress }: { item: Interval; onDone: (perfect: boolean) => void; onProgress?: (p: number) => void }) {
  const t = useT()
  const [done, setDone] = useState<Done[]>([])
  const [feedback, setFeedback] = useState<null | boolean>(null)
  const endRef = useRef<HTMLDivElement>(null)
  const index = done.length - (feedback === null ? 0 : 1)
  const active = index < 3 && feedback === null ? index : -1

  const right = item.op === '>' || item.op === '≥'
  const wide = item.op === '≤' || item.op === '≥'
  const atText = item.atText ?? `$${String(item.at).replace('-', '−')}$`
  // الأجوبة: 0) موضع العدد  1) 1 = يمين، 0 = يسار  2) 0 = مغلق، 1 = مفتوح
  const answers = [item.at, right ? 1 : 0, wide ? 0 : 1]

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [done.length])

  const pick = (v: number) => {
    if (active < 0) return
    const ok = v === answers[active]
    setDone((d) => [...d, { pick: v, ok }])
    setFeedback(ok)
  }
  const reveal = () => {
    setDone((d) => [...d, { pick: NaN, ok: false, gave: true }])
    setFeedback(false)
  }
  const advance = () => {
    setFeedback(null)
    onProgress?.(done.length / 3)
    if (done.length >= 3) onDone(done.every((d) => d.ok))
  }

  // اللي انرسم لهلأ: بعد كل مهمة بينرسم الصح (والغلط بالأحمر لحد ما يكمّل)
  const shown = {
    at: done[0] ? item.at : undefined,
    badAt: feedback === false && index === 0 && !done[0]?.gave ? done[0]?.pick : undefined,
    side: done[1] ? answers[1] : undefined,
    badSide: feedback === false && index === 1 && !done[1]?.gave ? done[1]?.pick : undefined,
    wide: done[2] ? wide : undefined,
  }

  const explain: Explain = item.explain ?? { kind: 'numberLine', at: item.at, op: item.op, atText: item.atText, lines: item.lines }
  const answerOf = (k: number): ReactNode =>
    k === 0 ? <MathText text={atText} /> : k === 1 ? t(right ? 'interval.bigger' : 'interval.smaller') : t(wide ? 'interval.closed' : 'interval.open')

  return (
    <ItemShell
      onReveal={index < 3 && feedback === null ? reveal : undefined}
      bottom={
        feedback !== null && (
          <Feedback
            ok={feedback}
            page={item.page}
            mark={item.marks[index]}
            why={item.why}
            explain={explain}
            answer={answerOf(index)}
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
      </p>
      </Printed>

      <ol className="mb-3 flex flex-col gap-2">
        {TASKS.map((key, i) => {
          if (i > index) return null
          const d = done[i]
          return (
            <li key={key} className={cn('flex items-center gap-2 rounded-xl px-3 py-2', i === active && 'bg-soft ring-2 ring-primary/30')}>
              <span className="text-[17px] font-black text-primary">{i + 1})</span>
              <p className="flex-1 text-[17px] leading-[1.8] font-bold">{t(key)}</p>
              <span
                className={cn(
                  'shrink-0 rounded-full px-2 py-0.5 text-xs font-bold',
                  d?.ok && 'bg-good-soft text-good',
                  d && !d.ok && 'bg-bad-soft text-bad line-through',
                  !d && 'border border-ink/15 text-ink-3',
                )}
              >
                {item.marks[i]}
              </span>
            </li>
          )
        })}
      </ol>

      <Card className="px-2 py-3">
        <Axis at={item.at} atText={atText} shown={shown} onPoint={active === 0 ? pick : undefined} onSide={active === 1 ? pick : undefined} />
      </Card>

      {active === 2 && (
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          {[0, 1].map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => pick(v)}
              className="flex flex-col items-center gap-0.5 rounded-xl border-[1.5px] border-rule bg-card px-2 py-2 transition-colors active:bg-sheet-card"
            >
              {/* شكل القوس متل الكتاب: بيفتح لجهة الحلول إذا مغلق، ولعكسها إذا مفتوح */}
              <span className="text-3xl leading-none font-black text-primary" dir="ltr">
                {(answers[1] === 1) === (v === 0) ? '[' : ']'}
              </span>
              <span className="text-[13px] leading-5 font-bold text-ink-2">{t(v === 0 ? 'interval.closed' : 'interval.open')}</span>
            </button>
          ))}
        </div>
      )}
      <div ref={endRef} />
    </ItemShell>
  )
}

const plain = (s: string) => s.replace(/\$/g, '').replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '$1/$2')

/** مستقيم الأعداد: العلامات قابلة للكبس (المهمة 1)، ونصفاه قابلين للكبس (المهمة 2) */
function Axis({
  at,
  atText,
  shown,
  onPoint,
  onSide,
}: {
  at: number
  atText: string
  shown: { at?: number; badAt?: number; side?: number; badSide?: number; wide?: boolean }
  onPoint?: (v: number) => void
  onSide?: (v: number) => void
}) {
  const lo = Math.floor(at) - 4
  const hi = Math.ceil(at) + 4
  const X = (v: number) => 18 + ((v - lo) / (hi - lo)) * 284
  const y = 46
  const ticks = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i)
  if (!Number.isInteger(at)) ticks.push(at)
  // مشتّتات نصّية للعدد غير الصحيح: نفس الكسر بيطلع بمكانه، والباقي أعداد صحيحة
  const label = (v: number) => (v === at && !Number.isInteger(at) ? plain(atText) : String(v).replace('-', '−'))
  const ax = X(at)
  const side = shown.side
  // القوس بيفتح لبرّا الحلول إذا كانت تامة، ولجوّاتها إذا كانت واسعة
  const bracket = shown.wide !== undefined && side !== undefined ? ((side === 1) === shown.wide ? 7 : -7) : null
  return (
    <svg viewBox="0 0 320 92" className="mx-auto w-full max-w-[360px] touch-manipulation select-none" direction="ltr">
      {/* نصفا المستقيم للمهمة 2 */}
      {onSide &&
        [0, 1].map((v) => (
          <rect
            key={v}
            x={v === 1 ? ax : 4}
            y={y - 22}
            width={v === 1 ? 314 - ax : ax - 4}
            height={44}
            rx={10}
            className="cursor-pointer fill-primary/6 stroke-primary/30 hover:fill-primary/12"
            strokeDasharray="4 4"
            onClick={() => onSide(v)}
          />
        ))}
      <line x1={8} y1={y} x2={312} y2={y} stroke="var(--fig-axis)" strokeWidth={2} />
      <path d={`M306 ${y - 5} L313 ${y} L306 ${y + 5}`} fill="none" stroke="var(--fig-axis)" strokeWidth={2} />
      {shown.badSide !== undefined && (
        <line x1={ax} y1={y} x2={shown.badSide === 1 ? 310 : 10} y2={y} stroke="var(--bad)" strokeWidth={6} strokeDasharray="8 6" strokeLinecap="round" />
      )}
      {side !== undefined && (
        <line x1={ax} y1={y} x2={side === 1 ? 310 : 10} y2={y} stroke="var(--color-primary)" strokeWidth={6} strokeLinecap="round" className="animate-[pop_0.4s_ease-out]" />
      )}
      {ticks.map((v) => {
        const hit = shown.at === v || shown.badAt === v
        const color = shown.badAt === v ? 'var(--bad)' : shown.at === v ? 'var(--color-primary)' : 'var(--fig-mute)'
        const frac = !Number.isInteger(v)
        return (
          <g key={v} onClick={onPoint ? () => onPoint(v) : undefined} className={cn(onPoint && 'cursor-pointer')}>
            {onPoint && <rect x={X(v) - 12} y={frac ? y - 40 : y - 14} width={24} height={frac ? 30 : 50} fill="transparent" />}
            <line x1={X(v)} y1={y - 6} x2={X(v)} y2={y + 6} stroke={hit ? color : 'var(--fig-axis)'} strokeWidth={hit ? 3 : 1.5} />
            {hit && <circle cx={X(v)} cy={y} r={5} fill={color} />}
            <text x={X(v)} y={frac ? y - 18 : y + 26} textAnchor="middle" fontSize={frac ? 13 : 14} fontWeight={hit ? 900 : 700} fill={color}>
              {label(v)}
            </text>
          </g>
        )
      })}
      {bracket !== null && (
        <path
          d={`M${ax + bracket} ${y - 14} L${ax} ${y - 14} L${ax} ${y + 14} L${ax + bracket} ${y + 14}`}
          fill="none"
          stroke="var(--color-primary)"
          strokeWidth={3.5}
          strokeLinejoin="round"
          className="animate-[pop_0.3s_ease-out]"
        />
      )}
    </svg>
  )
}
