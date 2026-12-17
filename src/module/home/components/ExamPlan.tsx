import { memo, useState, useSyncExternalStore } from 'react'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { useExamDate } from '../exam-dates'
import { useHomeStore } from '../store'

// Exam countdown, compact (2026-12-16): one title line, then one row of four small tickets
// (same ticket look as the admin ad cards: dashed tear line with two half-circle notches).
export default function ExamPlan() {
  const t = useT()
  const grade = useHomeStore((s) => s.grade)
  const exam = useExamDate(grade)
  const date = chipFmt.format(new Date(exam.at))

  return (
    <section className="px-4 pt-7 md:px-6">
      {/* The whole section is one bordered card, taped to the page */}
      <div className="relative mx-auto max-w-xl rounded-3xl border border-rule bg-card px-3 pt-4 pb-3">
        <span aria-hidden className="tape absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-2" />
        <div className="flex items-center justify-between gap-3">
          <p className="min-w-0 truncate text-[13px] font-black md:text-sm">{t('plan.countdown', { grade: t(`grades.${grade}`) })}</p>
          <span className="flex shrink-0 items-center gap-1 text-[11px] font-bold text-ink-3">
            <IconRenderer name="calendar_outlined" width={13} height={13} />
            {exam.approximate ? t('plan.dateApprox', { date }) : date}
          </span>
        </div>

        {/* Days on the left … seconds on the right, like a clock (the user's earlier choice) */}
        {/* The four tickets touch and lock together like puzzle pieces in the middle */}
        <div dir="ltr" className="mt-2 grid grid-cols-4" role="timer" aria-live="off">
          {UNITS.map((u, i) => (
            <Ticket key={u} to={exam.at} unit={u} first={i === 0} last={i === UNITS.length - 1} />
          ))}
        </div>
      </div>
    </section>
  )
}

const chipFmt = new Intl.DateTimeFormat('ar-SY-u-nu-latn', { day: 'numeric', month: 'long', timeZone: 'Asia/Damascus' })

const UNITS = ['days', 'hours', 'minutes', 'seconds'] as const
type Unit = (typeof UNITS)[number]

// One shared 1 s clock outside React. Each unit reads only its own number from it (useSyncExternalStore),
// so a tick re-renders the seconds unit alone; minutes/hours/days render only when their number changes.
// Inside a unit, RollDigit is memoised: only the digit that actually changed renders and animates.
let clockNow = Date.now()
const clockListeners = new Set<() => void>()
let clockTimer: ReturnType<typeof setInterval> | undefined
function subscribeClock(listener: () => void) {
  clockListeners.add(listener)
  if (!clockTimer) {
    clockNow = Date.now()
    clockTimer = setInterval(() => {
      clockNow = Date.now()
      clockListeners.forEach((l) => l())
    }, 1000)
  }
  return () => {
    clockListeners.delete(listener)
    if (!clockListeners.size) {
      clearInterval(clockTimer)
      clockTimer = undefined
    }
  }
}
function unitValue(to: string, u: Unit) {
  const left = Math.max(0, Math.floor((new Date(to).getTime() - clockNow) / 1000))
  if (u === 'days') return Math.floor(left / 86400)
  if (u === 'hours') return Math.floor(left / 3600) % 24
  if (u === 'minutes') return Math.floor(left / 60) % 60
  return left % 60
}

function useUnit(to: string, unit: Unit) {
  return useSyncExternalStore(subscribeClock, () => unitValue(to, unit))
}

// One ticket: the number, a dashed tear line, the unit name. Renders only when its own number changes.
// Outer ends of the row stay plain. Between two tickets: a puzzle tab sticking into the next one.
const Ticket = memo(function Ticket({ to, unit, first, last }: { to: string; unit: Unit; first: boolean; last: boolean }) {
  const t = useT()
  const value = useUnit(to, unit)
  return (
    <div dir="rtl" className={cn('relative border-y border-r border-rule bg-card', first && 'rounded-l-2xl border-l', last && 'rounded-r-2xl')}>
      <Digits value={value} pad={2} className="justify-center pt-2 pb-1.5 text-[26px] leading-[1.15] font-black text-primary md:text-3xl" />
      <div className="relative border-t-2 border-dashed border-rule">
        {/* Puzzle tab: same circle, outer half shown, covering the shared edge and bulging into the next ticket */}
        {!last && (
          <span aria-hidden className="absolute -top-[10px] -right-[10px] z-10 size-[18px] rounded-full border border-rule bg-card [clip-path:inset(0_0_0_8px)]" />
        )}
      </div>
      <span className="block py-1 text-center text-[11px] font-bold text-ink-3">{t(`plan.units.${unit}`)}</span>
    </div>
  )
})

function Digits({ value, pad, className }: { value: number; pad: number; className?: string }) {
  const digits = String(value).padStart(pad, '0').split('')
  return (
    <span dir="ltr" className={cn('flex tabular-nums', className)}>
      {digits.map((d, k) => (
        // keyed from the right so the ones digit keeps its slot when days drop from 100 to 99
        <RollDigit key={digits.length - k} d={d} />
      ))}
    </span>
  )
}

// One digit: when it changes the old one slides up and out and the new one comes up from below.
// Fixed width so the row doesn't jump when a 1 turns into an 8. Clipped top/bottom only (the roll):
// sideways the black digits are wider than the slot, and clipping there cut their edges off.
const RollDigit = memo(function RollDigit({ d }: { d: string }) {
  const [state, setState] = useState({ cur: d, prev: null as string | null, n: 0 })
  if (state.cur !== d) setState({ cur: d, prev: state.cur, n: state.n + 1 })
  return (
    <span className="relative inline-block h-[1.15em] w-[0.66em] overflow-x-visible overflow-y-clip text-center">
      {state.prev !== null && (
        <span key={`p${state.n}`} aria-hidden className="roll-out absolute inset-x-0 top-0">
          {state.prev}
        </span>
      )}
      <span key={`c${state.n}`} className={cn('block', state.prev !== null && 'roll-in')}>
        {state.cur}
      </span>
    </span>
  )
})
