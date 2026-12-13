import { Button } from '@/components/ui/button'
import { FormRootMessage } from '@/components/ui/form'
import { useT } from '@/lib/i18n'
import BackButton from './BackButton'

type Props = {
  /** مفتاح نص الزر، ومفتاح نصه وقت الانتظار */
  label: string
  pendingLabel: string
  pending: boolean
  disabled?: boolean
  /** موجود → زر «تراجع» جنب الزر الأساسي */
  onBack?: () => void
  className?: string
}

/** صف الأزرار تحت كل فورم: (تراجع) + الزر الأساسي، وتحته خطأ الفورم العام. */
export default function AuthActions({ label, pendingLabel, pending, disabled, onBack, className }: Props) {
  const t = useT()
  return (
    <div className={className}>
      <div className="flex gap-3">
        {onBack && <BackButton onClick={onBack} />}
        <Button type="submit" variant="auth" size="auth" className="flex-1" disabled={disabled || pending}>
          {t(pending ? pendingLabel : label)}
        </Button>
      </div>
      <FormRootMessage className="mt-2 text-center" />
    </div>
  )
}
