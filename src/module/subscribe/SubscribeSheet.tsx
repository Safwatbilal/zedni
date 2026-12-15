import { useEffect, useState } from 'react'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { waLink, WHATSAPP_NUMBER } from '@/lib/contact'
import { useBackClose } from '@/hooks/use-back-button'
import { useT } from '@/lib/i18n'
import { useAuthStore } from '@/module/auth/store/auth-store'
import { BUNDLE_PRICE, READY_SUBJECTS, SUBJECT_PRICE, SUBJECTS_BY_GRADE } from '@/module/home/data'
import { useHomeStore } from '@/module/home/store'
import { useNavigate } from 'react-router-dom'
import { deviceId } from '@/lib/device'
import { activateCode, CodeError } from './api'
import Guarantee from './Guarantee'
import { useReferral } from './invite'
import { useSubscribeSheet } from './store'

// لوحة الاشتراك (من تحت): الدفع مو جوّا التطبيق.
// 1) الطالب بيبعتلنا على واتساب رسالة جاهزة (شو بدو، الصف، السعر، رقمه، كود صديق)
// 2) بيدفع ومنبعتله كود  3) بيكتب الكود هون وبتنفتح المواد.
export default function SubscribeSheet() {
  const t = useT()
  const { open, subjects, bundle, step, setStep, setActivated, activated, close } = useSubscribeSheet()
  const grade = useHomeStore((s) => s.grade)
  const subscribe = useHomeStore((s) => s.subscribe)
  const phone = useAuthStore((s) => s.phone)
  const referral = useReferral()
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [friendOpen, setFriendOpen] = useState(false)
  const navigate = useNavigate()
  useBackClose(open, close)

  useEffect(() => {
    if (!open) return
    setCode('')
    setError('')
    setFriendOpen(false)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, close])

  if (!open) return null

  const all = SUBJECTS_BY_GRADE[grade].map((s) => s.id)
  const wanted = bundle ? all : subjects.length ? subjects : (READY_SUBJECTS[grade] ?? [])
  const what = bundle ? t('home.banners.bundle.title') : wanted.map((id) => t(`subjects.${id}`)).join('، ')
  const price = bundle ? BUNDLE_PRICE[grade] : wanted.length * SUBJECT_PRICE

  const message = [
    t('subscribe.msg.hello'),
    t('subscribe.msg.want', { what, grade: t(`grades.${grade}`) }),
    t('subscribe.msg.price', { price }),
    phone && t('subscribe.msg.phone', { phone }),
    referral.code && t('subscribe.msg.friend', { code: referral.code }),
  ]
    .filter(Boolean)
    .join('\n')

  const submit = async () => {
    setBusy(true)
    setError('')
    try {
      const got = await activateCode(code, { subjects: wanted, bundle, price })
      subscribe({ ...got, code: code.trim().toUpperCase(), device: deviceId() })
      setActivated(got.subjects)
    } catch (e) {
      setError(t(e instanceof CodeError && e.message === 'used' ? 'subscribe.code.used' : 'subscribe.code.invalid'))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sheet-wrap" role="dialog" aria-modal="true" aria-label={t('subscribe.title')}>
      <button type="button" aria-label={t('home.close')} onClick={close} className="absolute inset-0 bg-black/40" />
      <div className="relative max-h-[94dvh] w-full sheet-panel overflow-y-auto rounded-t-3xl bg-cream px-5 pt-2.5 pb-[calc(env(safe-area-inset-bottom)+20px)] text-ink shadow-[0_-6px_18px_rgb(0_0_0/0.15)]">
        <span className="mx-auto mb-3 block h-1.5 w-12 rounded-full bg-rule" />

        {step === 'how' ? (
          // مضغوطة لتنعرض بلا سكرول: العنوان والسعر بسطر، الخطوات بسطر، الضمان مختصر، وكود الصديق مطوي
          <>
            <div className="flex items-end justify-between gap-3">
              <div className="min-w-0 leading-tight">
                <p className="text-xs font-bold text-primary">{t('subscribe.title')}</p>
                <h2 className="truncate text-xl font-black">{what}</h2>
              </div>
              <p className="shrink-0 text-lg font-black text-primary">{t('home.price', { price })}</p>
            </div>

            <ol className="relative mt-4 grid grid-cols-3 gap-2 text-center">
              <span aria-hidden className="absolute inset-x-[16%] top-4 h-0.5 bg-primary/20" />
              {(['message', 'pay', 'code'] as const).map((k, i) => (
                <li key={k} className="relative flex flex-col items-center">
                  <span className="grid size-8 place-items-center rounded-full bg-primary text-sm font-black text-primary-foreground ring-4 ring-cream">{i + 1}</span>
                  <span className="mt-1.5 text-xs leading-tight font-black">{t(`subscribe.steps.${k}.title`)}</span>
                </li>
              ))}
            </ol>

            <Guarantee compact className="mt-4" />

            {friendOpen || referral.code ? (
              <input
                autoFocus={friendOpen && !referral.code}
                value={referral.code}
                onChange={(e) => referral.setCode(e.target.value)}
                placeholder={t('subscribe.friendPlaceholder')}
                aria-label={t('subscribe.friendLabel')}
                dir="ltr"
                className="mt-3 h-11 w-full rounded-2xl border border-rule bg-surface px-4 text-center text-base font-black tracking-[0.2em] uppercase outline-none focus:border-primary"
              />
            ) : (
              <button type="button" onClick={() => setFriendOpen(true)} className="mt-3 text-sm font-bold text-ink-3 underline underline-offset-4">
                {t('subscribe.friendAsk')}
              </button>
            )}

            <a
              href={waLink(message, WHATSAPP_NUMBER)}
              target="_blank"
              rel="noreferrer"
              onClick={() => setStep('code')}
              className="mt-4 flex h-12 items-center justify-center gap-2 rounded-full bg-primary text-base font-black text-primary-foreground shadow-[0_3px_0_#b8361d] active:translate-y-0.5 active:shadow-none"
            >
              <IconRenderer name="whatsapp_outlined" width={22} height={22} />
              {t('subscribe.whatsapp')}
            </a>
            <button type="button" onClick={() => setStep('code')} className="mt-1 h-11 w-full text-sm font-black text-primary">
              {t('subscribe.haveCode')}
            </button>
          </>
        ) : step === 'done' ? (
          // وصل الاشتراك: شو انفتح، وإيمتى، وحقّه بالتحديثات
          <>
            <div className="flex items-center gap-3">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                <IconRenderer name="tick_outlined" width={26} height={26} />
              </span>
              <div className="min-w-0 leading-tight">
                <h2 className="text-xl font-black">{t('subscribe.done.title')}</h2>
                <p className="mt-1 text-xs text-ink-3">
                  {t('subscribe.done.device')} ·{' '}
                  {new Date().toLocaleDateString('ar-SY-u-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' })}
                </p>
              </div>
            </div>
            <ul className="mt-3 flex flex-wrap gap-2">
              {activated.map((id) => (
                <li key={id} className="rounded-full bg-sheet-card px-3 py-1 text-sm font-black">
                  {t(`subjects.${id}`)}
                </li>
              ))}
            </ul>
            <Guarantee compact className="mt-4" />
            <button
              type="button"
              onClick={close}
              className="mt-4 h-12 w-full rounded-full bg-primary text-base font-black text-primary-foreground shadow-[0_3px_0_#b8361d] active:translate-y-0.5 active:shadow-none"
            >
              {t('subscribe.done.start')}
            </button>
            <button
              type="button"
              onClick={() => {
                close()
                navigate('/account/purchases')
              }}
              className="mt-1 h-11 w-full text-sm font-black text-primary"
            >
              {t('subscribe.done.where')}
            </button>
          </>
        ) : (
          <>
            <h2 className="text-xl leading-tight font-black">{t('subscribe.code.title')}</h2>
            <p className="mt-1 text-sm text-ink-3">{t('subscribe.code.hint')}</p>
            <p className="mt-3 flex items-start gap-2 rounded-2xl bg-sheet-card p-3 text-[13px] leading-snug text-ink-2">
              <IconRenderer name="mobile_outlined" width={18} height={18} className="mt-0.5 shrink-0 text-primary" />
              {t('subscribe.code.rule')}
            </p>
            <input
              autoFocus
              value={code}
              onChange={(e) => {
                setCode(e.target.value.toUpperCase())
                setError('')
              }}
              onKeyDown={(e) => e.key === 'Enter' && code.trim() && submit()}
              placeholder="XXXX-XXXX"
              dir="ltr"
              aria-invalid={!!error}
              className="mt-5 h-14 w-full rounded-2xl border border-rule bg-surface px-4 text-center text-xl font-black tracking-[0.25em] outline-none focus:border-primary aria-invalid:border-destructive"
            />
            {error && <p className="mt-2 text-sm font-bold text-destructive">{error}</p>}
            <button
              type="button"
              disabled={!code.trim() || busy}
              onClick={submit}
              className="mt-5 h-13 w-full rounded-full bg-primary text-base font-black text-primary-foreground shadow-[0_3px_0_#b8361d] active:translate-y-0.5 active:shadow-none disabled:opacity-50"
            >
              {t(busy ? 'subscribe.code.checking' : 'subscribe.code.submit')}
            </button>
            <button type="button" onClick={() => setStep('how')} className="mt-3 h-11 w-full text-sm font-black text-primary">
              {t('subscribe.code.back')}
            </button>
          </>
        )}
      </div>
    </div>
  )
}
