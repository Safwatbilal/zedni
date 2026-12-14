import type { ComponentProps } from 'react'
import { Input } from '@/components/ui/input'

/** Syrian mobile number: a +963 box with the flag, then the field. FormControl puts id and aria on the input. */
export default function PhoneInput(props: ComponentProps<'input'>) {
  return (
    <div dir="ltr" className="flex gap-2.5">
      <span className="flex h-13 shrink-0 items-center gap-2 rounded-xl border border-rule bg-sheet-card px-4 font-bold text-ink">
        <img src="/flags/SY.svg" alt="" className="h-4 rounded-[3px]" />
        +963
      </span>
      <Input
        variant="paper"
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        placeholder="9XXXXXXXX"
        className="flex-1 tracking-wide"
        {...props}
      />
    </div>
  )
}
