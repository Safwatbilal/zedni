import { Button } from '@/components/ui/button'
import { useT } from '@/lib/i18n'

// زر «تراجع» المحدَّد جنب الزر الأساسي تحت
export default function BackButton({ onClick }: { onClick: () => void }) {
  const t = useT()
  return (
    <Button type="button" variant="ink-outline" size="auth" onClick={onClick}>
      {t('common.back')}
    </Button>
  )
}
