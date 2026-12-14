import type { ComponentProps } from 'react'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { GRADES, type Grade } from '../types'

type Props = Omit<ComponentProps<'div'>, 'onChange'> & {
  value?: Grade
  onChange: (grade: Grade) => void
}

/** Grade picker: ninth / scientific bac / literary bac */
export default function GradePicker({ value, onChange, className, ...props }: Props) {
  const t = useT()
  return (
    <div role="radiogroup" className={cn('grid grid-cols-3 gap-2', className)} {...props}>
      {GRADES.map((id) => (
        <button
          key={id}
          type="button"
          role="radio"
          aria-checked={value === id}
          onClick={() => onChange(id)}
          className={cn(
            'h-13 rounded-xl px-2 text-sm font-bold transition',
            value === id ? 'bg-primary text-primary-foreground shadow-[0_3px_0_#b8361d]' : 'border border-rule bg-sheet-card text-ink',
          )}
        >
          {t(`grades.${id}`)}
        </button>
      ))}
    </div>
  )
}
