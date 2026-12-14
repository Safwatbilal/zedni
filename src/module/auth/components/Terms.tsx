import { useT } from '@/lib/i18n'

/** "By pressing «…» you agree to the terms and the privacy policy." `action` is the button's i18n key */
export default function Terms({ action }: { action: string }) {
  const t = useT()
  const and = t('auth.terms.and')
  return (
    <p className="text-[13px] leading-relaxed text-ink-2">
      {t('auth.terms.before', { action: t(action) })}{' '}
      <button type="button" className="font-bold text-primary underline">
        {t('auth.terms.conditions')}
      </button>{' '}
      <span className="whitespace-nowrap">
        {and}
        {and.length > 1 ? ' ' : ''}
        <button type="button" className="font-bold text-primary underline">
          {t('auth.terms.privacy')}
        </button>
        .
      </span>
    </p>
  )
}
