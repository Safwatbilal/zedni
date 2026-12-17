import { useEffect, useState } from 'react'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { waLink, WHATSAPP_NUMBER } from '@/lib/contact'
import { useBackClose } from '@/hooks/use-back-button'
import { useT } from '@/lib/i18n'
import { FREE_LESSON, READY_SUBJECTS, SUBJECTS_BY_GRADE, type SubjectId } from '@/module/home/data'
import SubjectCard, { PriceBadge } from '@/module/home/components/SubjectCard'
import { useHomeStore } from '@/module/home/store'
import { useNavigate } from 'react-router-dom'
import { cn } from '@/lib/utils'
import type { PriceLine } from './pricing'
import { activateCode, CodeError } from './api'
import { refreshContent } from '@/module/content/store'
import { waitText } from '@/lib/error-text'
import { useAuthStore } from '@/module/auth/store/auth-store'
import Guarantee from './Guarantee'
import Price from './Price'
import { sumLines, usePricing } from './pricing'
import { useReferral } from './invite'
import { useSubscribeSheet } from './store'

// صفحة الاشتراك (شاشة كاملة فوق التطبيق، مو درج من تحت، 2026-12-16): الدفع مو جوّا التطبيق.
// فوق: بانر الخصم إذا في خصم شغّال. الكروت كل تنتين بسطر. تحت ثابت: المجموع، شام كاش، زر واتساب.
// 1) الطالب بيختار مادة أو أكتر (كروت المواد)، وبيبعتلنا على واتساب رسالة جاهزة بتتحدّث مع اختياره:
//    اسمه، الصف، كل مادة بسعرها (والسعر القديم إذا في خصم)، المجموع، رقمه، كود صديق
// 2) بيدفع ومنبعتله كود  3) بيكتب الكود هون وبتنفتح المواد.
export default function SubscribeSheet() {
  const t = useT()
  const { open, subjects, step, setStep, setActivated, activated, close, trial } = useSubscribeSheet()
  const grade = useHomeStore((s) => s.grade)
  const owned = useHomeStore((s) => s.owned[s.grade])
  const phone = useAuthStore((s) => s.phone)
  const fullName = useAuthStore((s) => s.fullName)
  /** The subjects ticked in the sheet (starts from the ones it was opened for) */
  const [picked, setPicked] = useState<SubjectId[]>([])
  const referral = useReferral()
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [friendOpen, setFriendOpen] = useState(false)
  const navigate = useNavigate()
  const pricing = usePricing(grade)
  useBackClose(open, close)

  useEffect(() => {
    if (!open) return
    setCode('')
    setError('')
    setFriendOpen(false)
    const can = (READY_SUBJECTS[grade] ?? []).filter((id) => !owned?.includes(id) && pricing.forSale(id))
    const start = subjects.filter((id) => can.includes(id))
    setPicked(start.length ? start : can)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // Reset only when the sheet opens (or is opened for other subjects)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, close, subjects])

  if (!open) return null

  // Every subject of the grade the student doesn't have yet is listed (the server refuses to sell one twice);
  // only the ready ones can be ticked, the others show as "soon"
  const ready = READY_SUBJECTS[grade] ?? []
  // Subjects whose paper started are no longer sold: they leave the list
  const notOwned = SUBJECTS_BY_GRADE[grade].filter((s) => !owned?.includes(s.id) && pricing.forSale(s.id))
  /** Opened from a subject that is no longer sold (e.g. a locked lesson after its paper): say why it isn't offered */
  const closed = subjects.filter((id) => !owned?.includes(id) && !pricing.forSale(id))
  // The subject the sheet was opened from (e.g. physics) comes first: in the cards and in the WhatsApp message (2026-12-16)
  const rank = (id: SubjectId) => (subjects.includes(id) ? 0 : ready.includes(id) ? 1 : 2)
  const ordered = [...notOwned].sort((a, b) => rank(a.id) - rank(b.id))
  const choices = ordered.map((s) => s.id).filter((id) => ready.includes(id))
  const wanted = choices.filter((id) => picked.includes(id))
  const toggle = (id: SubjectId) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))
  // With a running discount the line carries both: the old price (struck) and the one the student pays
  const line = sumLines(wanted.map(pricing.subject))
  // Running discounts on what can be bought: shown as a banner at the top
  const offers = choices.map((id) => ({ id, l: pricing.subject(id) })).filter((o) => o.l.final < o.l.price)
  const freeLesson = trial ? FREE_LESSON[trial] : undefined

  const message = [
    t('subscribe.msg.hello'),
    fullName && t('subscribe.msg.name', { name: fullName }),
    t('subscribe.msg.grade', { grade: t(`grades.${grade}`) }),
    t('subscribe.msg.subjects'),
    ...wanted.map((id) => {
      const l = pricing.subject(id)
      const name = t(`subjects.${id}`)
      return l.final < l.price ? t('subscribe.msg.itemOff', { name, price: l.final, old: l.price }) : t('subscribe.msg.item', { name, price: l.final })
    }),
    t('subscribe.msg.total', { price: line.final }),
    phone && t('subscribe.msg.phone', { phone }),
    referral.code && t('subscribe.msg.friend', { code: referral.code }),
  ]
    .filter(Boolean)
    .join('\n')

  const submit = async () => {
    setBusy(true)
    setError('')
    try {
      const opened = await activateCode(code)
      setActivated(opened.map((s) => s.subject))
      // access → full: the manifest changes, and the subject comes again with every lesson
      void refreshContent()
    } catch (e) {
      const err = e instanceof CodeError ? e : new CodeError('subscribe.code.invalid')
      setError(t(err.message, err.retryAfter ? { time: waitText(t, err.retryAfter) } : undefined))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-background text-ink" role="dialog" aria-modal="true" aria-label={t('subscribe.title')}>
      {/* Same header as the inner pages: round back button on the side, the title in the middle */}
      <header className="app-header items-center gap-2 bg-background text-ink">
        <span className="flex w-10 shrink-0 justify-start">
          <button
            type="button"
            onClick={close}
            aria-label={t('common.back')}
            className="grid size-10 place-items-center rounded-full border border-border bg-card transition active:scale-95"
          >
            <IconRenderer name="arrow2_right_outlined" width={20} height={20} />
          </button>
        </span>
        <h1 className="flex-1 truncate text-center text-[17px] font-black">{t('subscribe.title')}</h1>
        <span className="w-10 shrink-0" />
      </header>
      {/* Fills the screen under the header, so the WhatsApp block can sit at the very bottom */}
      <div className="mx-auto flex min-h-[calc(100dvh-4.5rem)] w-full max-w-xl flex-col px-4 pt-4">
        {step === 'how' ? (
          <>
            {closed.length > 0 && (
              <p className="mb-4 rounded-2xl bg-sheet-card px-3 py-2.5 text-sm leading-relaxed font-bold text-ink-2">
                {t('subscribe.closed', { subjects: closed.map((id) => t(`subjects.${id}`)).join('، ') })}
              </p>
            )}
            {offers.length > 0 && <OfferBanner offers={offers} />}
            <h2 className={cn('text-xl leading-tight font-black', offers.length > 0 && 'mt-5')}>{t('subscribe.pick')}</h2>

            {/* Same cards as the home page with the price only, in one sideways row (no page scroll); tap to tick one or several.
                The subject it was opened from first, then the ready ones, "soon" ones at the end. */}
            <ul className="-mx-4 mt-3 flex snap-x snap-mandatory scroll-px-4 gap-2.5 overflow-x-auto px-4 pt-0.5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {ordered.map((s, i) => {
                  const isReady = ready.includes(s.id)
                  return (
                    <SubjectCard
                      key={s.id}
                      id={s.id}
                      ready={isReady}
                      seed={i}
                      compact
                      className="w-[42%] max-w-48 min-w-36 shrink-0 snap-start"
                      selected={picked.includes(s.id)}
                      onSelect={() => toggle(s.id)}
                    >
                      {isReady ? <PriceBadge line={pricing.subject(s.id)} stacked /> : <span className="text-xs font-bold text-ink-3">{t('home.soonChip')}</span>}
                    </SubjectCard>
                  )
                })}
            </ul>

            {/* Friend code, with what it's for */}
            <div className="mt-4 mb-4 rounded-2xl border border-rule bg-card p-3">
              <div className="flex items-start gap-2.5">
                <IconRenderer name="gift_outlined" width={20} height={20} className="mt-0.5 shrink-0 text-primary" />
                <p className="min-w-0 flex-1 text-xs leading-snug text-ink-2">
                  <span className="block text-sm font-black text-ink">{t('subscribe.friendAsk')}</span>
                  {t('subscribe.friendWhy')}
                </p>
                {!friendOpen && !referral.code && (
                  <button type="button" onClick={() => setFriendOpen(true)} className="shrink-0 rounded-full bg-sheet-card px-3 py-1.5 text-xs font-black text-primary">
                    {t('subscribe.friendAdd')}
                  </button>
                )}
              </div>
              {(friendOpen || referral.code) && (
                <input
                  autoFocus={friendOpen && !referral.code}
                  value={referral.code}
                  onChange={(e) => referral.setCode(e.target.value)}
                  placeholder={t('subscribe.friendPlaceholder')}
                  aria-label={t('subscribe.friendLabel')}
                  dir="ltr"
                  className="mt-2.5 h-11 w-full rounded-xl border border-rule bg-surface px-4 text-center text-base font-black tracking-[0.2em] uppercase outline-none focus:border-primary"
                />
              )}
            </div>

            {/* Pinned to the bottom of the page: the total and the WhatsApp button stay in reach however long the list is */}
            <div className="sticky bottom-0 -mx-4 mt-auto border-t border-rule bg-background px-4 pt-3 pb-[calc(env(safe-area-inset-bottom)+12px)]">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-black">{t('subscribe.total', { count: wanted.length })}</span>
                {wanted.length > 0 && <Price line={line} className="text-lg font-black text-primary" />}
              </div>
              {/* How they pay and how fast we answer */}
              <p className="mt-1 flex items-center gap-1.5 text-xs font-bold text-ink-3">
                <IconRenderer name="money_outlined" width={14} height={14} className="text-primary" />
                {t('subscribe.payNote')}
              </p>
              <a
                href={wanted.length ? waLink(message, WHATSAPP_NUMBER) : undefined}
                aria-disabled={!wanted.length}
                target="_blank"
                rel="noreferrer"
                onClick={() => wanted.length && setStep('code')}
                className="mt-2 flex h-12 aria-disabled:pointer-events-none aria-disabled:opacity-50 items-center justify-center gap-2 rounded-full bg-primary text-base font-black text-primary-foreground shadow-[0_3px_0_#b8361d] active:translate-y-0.5 active:shadow-none"
              >
                <IconRenderer name="whatsapp_outlined" width={22} height={22} />
                {t('subscribe.whatsapp')}
              </a>
              <div className="mt-1 flex">
                {freeLesson && (
                  <button
                    type="button"
                    onClick={() => {
                      close()
                      navigate(`/lesson/${freeLesson}`)
                    }}
                    className="h-11 flex-1 text-sm font-black text-ink-2"
                  >
                    {t('subscribe.tryFree')}
                  </button>
                )}
                <button type="button" onClick={() => setStep('code')} className="h-11 flex-1 text-sm font-black text-primary">
                  {t('subscribe.haveCode')}
                </button>
              </div>
            </div>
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
                  {new Date().toLocaleDateString('ar-SY-u-nu-latn', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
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

/**
 * Discount banner in the same ticket look as the admin ad cards (cream, dashed tear line with two notches,
 * the value on the stub), only shorter. While the discount has an end time, a live countdown shows on it.
 */
function OfferBanner({ offers }: { offers: { id: SubjectId; l: PriceLine }[] }) {
  const t = useT()
  const names = offers.map((o) => t(`subjects.${o.id}`)).join('، ')
  const one = offers.length === 1 ? offers[0].l : null
  const value = one?.discount?.type === 'percent' && one.discount.percent ? `${one.discount.percent}%` : one ? (one.price - one.final).toLocaleString('en-US') : null
  const ends = offers.map((o) => o.l.discount?.endsAt).filter((d): d is string => !!d).sort()[0]
  return (
    <div className="relative flex h-[92px] overflow-hidden rounded-3xl bg-promo ring-1 ring-promo-edge">
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-1.5 p-3.5 pe-3">
        <span className="flex items-center gap-1.5">
          <span className="flex items-center gap-1 rounded-full bg-surface px-2.5 py-0.5 text-[11px] font-black text-primary">
            <IconRenderer name="tag_outlined" width={12} height={12} />
            {t('subscribe.offer.chip')}
          </span>
          {ends && <OfferCountdown to={ends} />}
        </span>
        <span className="line-clamp-1 text-[15px] leading-tight font-black text-ink">{t('subscribe.offer.title', { names })}</span>
      </div>

      {/* The stub: dashed tear line with half-circle notches top and bottom, the discount value on it */}
      <div className="relative grid w-[28%] shrink-0 place-items-center border-s-2 border-dashed border-promo-edge">
        <span aria-hidden className="absolute -top-3 -start-3 size-6 rounded-full bg-background" />
        <span aria-hidden className="absolute -bottom-3 -start-3 size-6 rounded-full bg-background" />
        {value ? (
          <span className="flex flex-col items-center text-primary">
            <span dir="ltr" className="text-[26px] leading-none font-black">
              {one?.discount?.type === 'percent' ? value : `−${value}`}
            </span>
            <span className="mt-0.5 text-[11px] font-black">{t('home.ads.off')}</span>
          </span>
        ) : (
          <IconRenderer name="tag_outlined" width={30} height={30} className="text-primary" />
        )}
      </div>
    </div>
  )
}

/** Live time left on the discount as a plain clock (days:hours:minutes:seconds, days left out once under a day), ticking every second. */
function OfferCountdown({ to }: { to: string }) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  const left = Math.max(0, Math.floor((Date.parse(to) - now) / 1000))
  const days = Math.floor(left / 86400)
  const parts = [...(days > 0 ? [days] : []), Math.floor(left / 3600) % 24, Math.floor(left / 60) % 60, left % 60]
  return (
    <span dir="ltr" className="flex items-center gap-0.5 text-[13px] font-black text-ink tabular-nums">
      {parts.map((n, i) => (
        <span key={i} className="flex items-center gap-0.5">
          {i > 0 && <span className="text-ink-3">:</span>}
          <span className="min-w-[1.6em] rounded-md bg-surface px-1 py-0.5 text-center">{String(n).padStart(2, '0')}</span>
        </span>
      ))}
    </span>
  )
}
