import { Button } from '@/components/ui/button'
import { useT } from '@/lib/i18n'

// The outlined back button next to the main button at the bottom
export default function BackButton({ onClick }: { onClick: () => void }) {
  const t = useT()
  return (
    <Button type="button" variant="ink-outline" size="auth" onClick={onClick}>
      {t('common.back')}
    </Button>
  )
}
