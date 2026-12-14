import Marked from '@/components/Marked'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'

/** A title with one marker-underlined word. `k` is a key holding before / mark / after */
export default function Title({ k, className }: { k: string; className?: string }) {
  const t = useT()
  return (
    <h1 className={cn('text-center text-xl font-black', className)}>
      {t(`${k}.before`)}
      <Marked>{t(`${k}.mark`)}</Marked>
      {t(`${k}.after`)}
    </h1>
  )
}
