import { Button } from '@/components/ui/button'
import { FormRootMessage } from '@/components/ui/form'
import { useT } from '@/lib/i18n'
import BackButton from './BackButton'

type Props = {
  /** i18n key of the button label, and of its pending label */
  label: string
  pendingLabel: string
  pending: boolean
  disabled?: boolean
  /** When set: a back button next to the main one */
  onBack?: () => void
  className?: string
}

/** The button row under each form: (back) + the main button, with the form-level error below. */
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
