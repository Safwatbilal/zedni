import { useEffect, useRef, useState, type ComponentProps, type KeyboardEvent } from 'react'
import { useT } from '@/lib/i18n'
import { toLatinDigits } from '@/lib/phone'
import { cn } from '@/lib/utils'

type Props = Omit<ComponentProps<'input'>, 'value' | 'onChange'> & {
  value: string
  /** `how`: 'filled' = the whole code came at once (paste, autofill), 'typed' = digit by digit */
  onChange: (v: string, how: 'typed' | 'filled') => void
  length?: number
}

/**
 * Six boxes, each its own input: tapping a box edits that box (typing replaces its digit, Backspace clears it).
 * The first box takes paste and one-time-code autofill: a whole code (or a WhatsApp message with it) fills all six.
 * A cleared box in the middle stays empty; the form gets the digits only once there is no gap.
 */
export default function OtpInput({ value, onChange, length = 6, className, onBlur, ref, ...props }: Props) {
  const t = useT()
  const refs = useRef<(HTMLInputElement | null)[]>([])
  const [cells, setCells] = useState<string[]>(() => Array.from({ length }, (_, i) => value[i] ?? ''))
  // Latest boxes for focus handlers that run before the re-render (focusing the next box right after typing)
  const cellsRef = useRef(cells)
  const [focused, setFocused] = useState<number | null>(null)

  // Changed from outside (reset after resend, code from the clipboard): take it
  useEffect(() => {
    const cur = cellsRef.current
    const gap = cur.findIndex((c) => !c)
    if (value === (gap === -1 ? cur : cur.slice(0, gap)).join('')) return
    const next = Array.from({ length }, (_, i) => value[i] ?? '')
    cellsRef.current = next
    setCells(next)
  }, [value, length])

  const commit = (next: string[], focusAt?: number, how: 'typed' | 'filled' = 'typed') => {
    cellsRef.current = next
    setCells(next)
    const gap = next.findIndex((c) => !c)
    // With a gap in the middle the form gets only the digits before it (never a wrong-order code)
    onChange((gap === -1 ? next : next.slice(0, gap)).join(''), how)
    if (focusAt !== undefined) refs.current[Math.max(0, Math.min(focusAt, length - 1))]?.focus()
  }

  const handleInput = (i: number, raw: string) => {
    const digits = toLatinDigits(raw).replace(/\D/g, '')
    const next = [...cells]
    if (!digits) {
      next[i] = ''
      return commit(next)
    }
    // Typed over a box that kept its old digit (no selection): the new digit is the one that isn't the old
    if (digits.length === 2 && cells[i] && digits.includes(cells[i])) {
      next[i] = digits[0] === cells[i] ? digits[1] : digits[0]
      return commit(next, i + 1)
    }
    if (digits.length === 1) {
      next[i] = digits
      return commit(next, i + 1)
    }
    // Paste / autofill: a full code replaces everything, a part fills from this box on
    if (digits.length >= length) return commit(digits.slice(0, length).split(''), length - 1, 'filled')
    digits.split('').forEach((d, k) => i + k < length && (next[i + k] = d))
    commit(next, i + digits.length, 'filled')
  }

  const handleKey = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !cells[i] && i > 0) {
      e.preventDefault()
      const next = [...cells]
      next[i - 1] = ''
      commit(next, i - 1)
    } else if (e.key === 'ArrowLeft' && i > 0) refs.current[i - 1]?.focus()
    else if (e.key === 'ArrowRight' && i < length - 1) refs.current[i + 1]?.focus()
  }

  // A tap past the first empty box goes to that empty box (no typing into the far end)
  const firstEmpty = cells.findIndex((c) => !c)
  const handleFocus = (i: number) => {
    const empty = cellsRef.current.findIndex((c) => !c)
    if (empty !== -1 && i > empty) return refs.current[empty]?.focus()
    setFocused(i)
    // Select the digit so typing replaces it
    requestAnimationFrame(() => refs.current[i]?.select())
  }

  return (
    <div dir="ltr" className={cn('flex justify-between gap-2', className)}>
      {cells.map((c, i) => (
        <input
          key={i}
          {...(i === 0 ? props : {})}
          ref={(el) => {
            refs.current[i] = el
            // The form's ref (focus on error) goes to the first box
            if (i !== 0) return
            if (typeof ref === 'function') ref(el)
            else if (ref) ref.current = el
          }}
          value={c}
          inputMode="numeric"
          autoComplete={i === 0 ? 'one-time-code' : 'off'}
          autoFocus={i === (firstEmpty === -1 ? 0 : firstEmpty)}
          // No maxLength: a pasted WhatsApp message ("رمز التحقق في زدني: 123456 …") is picked apart above
          aria-label={i === 0 ? t('auth.fields.otp') : `${t('auth.fields.otp')} ${i + 1}`}
          onChange={(e) => handleInput(i, e.target.value)}
          onKeyDown={(e) => handleKey(i, e)}
          onFocus={() => handleFocus(i)}
          onBlur={(e) => {
            setFocused((f) => (f === i ? null : f))
            onBlur?.(e)
          }}
          className={cn(
            'h-14 w-0 min-w-0 flex-1 rounded-xl border bg-sheet-card text-center text-2xl font-bold text-ink caret-transparent outline-none selection:bg-transparent',
            focused === i ? 'border-brand' : 'border-rule',
          )}
        />
      ))}
    </div>
  )
}
