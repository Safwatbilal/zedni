import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import type { PriceLine } from './pricing'

/**
 * «25,000 ل.س», or with a discount: «17,500 ل.س», the old price struck, and how much is off
 * (−30% for a percent discount, −7,500 for an amount off).
 */
export default function Price({ line, className, oldClassName }: { line: PriceLine; className?: string; oldClassName?: string }) {
  const t = useT()
  const off = line.final < line.price
  const d = line.discount
  return (
    <span className={cn('inline-flex flex-wrap items-baseline gap-x-1.5', className)}>
      <span className={cn(off && 'text-primary')}>{t('home.price', { price: line.final })}</span>
      {off && <s className={cn('text-[0.8em] font-bold text-ink-3', oldClassName)}>{line.price.toLocaleString('en-US')}</s>}
      {off && d && (
        <span dir="ltr" className="self-center rounded-full bg-primary/10 px-1.5 py-px text-[0.75em] leading-tight font-black text-primary">
          −{d.type === 'percent' && d.percent ? `${d.percent}%` : (line.price - line.final).toLocaleString('en-US')}
        </span>
      )}
    </span>
  )
}
