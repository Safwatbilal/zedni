import type { ComponentProps } from 'react'
import { useT } from '@/lib/i18n'
import { toLatinDigits } from '@/lib/phone'
import { cn } from '@/lib/utils'

type Props = Omit<ComponentProps<'input'>, 'value' | 'onChange'> & {
  value: string
  onChange: (v: string) => void
  length?: number
}

// Six boxes under one transparent input: supports paste and one-time-code autofill from the message
export default function OtpInput({ value, onChange, length = 6, className, ...props }: Props) {
  const t = useT()
  return (
    <div dir="ltr" className={cn('relative flex justify-between gap-2', className)}>
      {Array.from({ length }, (_, i) => {
        const active = i === Math.min(value.length, length - 1)
        return (
          <span
            key={i}
            className={cn(
              'flex h-14 flex-1 items-center justify-center rounded-xl border bg-sheet-card text-2xl font-bold text-ink',
              active ? 'border-brand' : 'border-rule',
            )}
          >
            {value[i] ?? ''}
          </span>
        )
      })}
      <input
        className="absolute inset-0 h-full w-full opacity-0"
        inputMode="numeric"
        autoComplete="one-time-code"
        autoFocus
        // No maxLength: a pasted WhatsApp message ("رمز التحقق في زدني: 123456 …") would be cut to its first
        // 6 characters before onChange; the digits are picked out of the whole text below instead.
        aria-label={t('auth.fields.otp')}
        {...props}
        value={value}
        onChange={(e) => onChange(toLatinDigits(e.target.value).replace(/\D/g, '').slice(0, length))}
      />
    </div>
  )
}
