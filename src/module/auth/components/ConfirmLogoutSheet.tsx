import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useDismissKeyboard } from '@/hooks/use-dismiss-keyboard'
import { useT } from '@/lib/i18n'
import { useConfirmLoginMutation } from '../hook'
import { useConfirmLogout } from '../store/confirm-store'

const PLATFORMS = ['android', 'ios', 'web', 'other']

/** «أمس 9:40 م»-style: day, month and time, Latin digits. */
const when = (iso: string) =>
  new Date(iso).toLocaleString('ar-SY-u-nu-latn', { day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit' })

/**
 * Single-device login: the account is open on another device. Tells the student to sync that device first,
 * then «متابعة» ends its session (POST /auth/confirm/) and «إلغاء» leaves everything as it is.
 * Mounted once in AuthShell; opens when a login answers `confirmLogout`.
 */
export default function ConfirmLogoutSheet() {
  const t = useT()
  const pending = useConfirmLogout((s) => s.pending)
  const close = useConfirmLogout((s) => s.close)
  const confirm = useConfirmLoginMutation()
  // Opens right after «تسجيل الدخول» while the phone field still has the keyboard up: close it so the sheet shows
  useDismissKeyboard(!!pending)
  if (!pending) return null
  const { platform, lastSyncAt } = pending.otherDevice
  const busy = confirm.isPending

  return (
    <div className="fixed inset-0 z-50 flex items-end sheet-wrap" role="dialog" aria-modal="true" aria-label={t('auth.confirm.title')}>
      <button type="button" aria-label={t('auth.confirm.cancel')} onClick={() => !busy && close()} className="absolute inset-0 animate-[fade-in_0.2s_ease-out] sheet-backdrop" />
      <div className="relative w-full sheet-panel animate-[sheet-up_0.4s_cubic-bezier(0.2,0.9,0.3,1)] rounded-t-3xl bg-card px-5 pt-2.5 pb-[calc(env(safe-area-inset-bottom)+16px)] text-ink">
        <span className="mx-auto mb-4 block h-1.5 w-12 rounded-full bg-rule" />
        <span className="grid size-12 place-items-center rounded-2xl bg-soft text-primary ring-1 ring-soft-edge">
          <IconRenderer name="mobile_outlined" width={26} height={26} />
        </span>
        <h2 className="mt-3 text-xl font-black">{t('auth.confirm.title')}</h2>
        <p className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-[13px] font-bold text-ink-3">
          <span>{t('auth.confirm.device', { platform: t(`auth.confirm.platform.${PLATFORMS.includes(platform) ? platform : 'other'}`) })}</span>
          {/* null until progress is sent (backend step 3): no time then */}
          {lastSyncAt && <span>{t('auth.confirm.lastSync', { time: when(lastSyncAt) })}</span>}
        </p>
        <p className="mt-3 rounded-2xl bg-soft px-3 py-2.5 text-[14px] leading-6 font-bold text-ink-2 ring-1 ring-soft-edge">{t('auth.confirm.text')}</p>
        {confirm.error && (confirm.error as { code?: string }).code !== 'auth.errors.confirmExpired' && (
          <p className="mt-3 text-[13px] font-bold text-bad">{t((confirm.error as { code?: string }).code ?? 'errors.server')}</p>
        )}
        <div className="mt-5 grid grid-cols-2 gap-2.5">
          <button type="button" disabled={busy} onClick={close} className="h-12 rounded-2xl border border-rule bg-card text-[15px] font-black text-ink-2 disabled:opacity-50 active:scale-[0.98]">
            {t('auth.confirm.cancel')}
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => confirm.mutate(pending.confirmToken)}
            className="h-12 rounded-2xl bg-primary text-[15px] font-black text-primary-foreground disabled:opacity-60 active:scale-[0.98]"
          >
            {busy ? t('auth.confirm.continuing') : t('auth.confirm.continue')}
          </button>
        </div>
      </div>
    </div>
  )
}
