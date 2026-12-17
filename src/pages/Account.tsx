import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import PageHeader from '@/layout/PageHeader'
import { waLink } from '@/lib/contact'
import { useT } from '@/lib/i18n'
import { formatPhone, normalizePhone } from '@/lib/phone'
import AvatarButton from '@/module/account/avatar/AvatarButton'
import PhoneInput from '@/module/auth/components/PhoneInput'
import { weekStats } from '@/module/account/weekly'
import { useAuthStore } from '@/module/auth/store/auth-store'
import { daysUntil } from '@/module/home/plan'
import { SUBJECTS_BY_GRADE } from '@/module/home/data'
import { useExamDate } from '@/module/home/exam-dates'
import { useHomeStore, useOwned } from '@/module/home/store'
import { sortedMistakes, useMistakes } from '@/module/lesson/mistakes'
import { useProgress } from '@/module/lesson/progress'
import { useParent } from '@/module/account/parent'
import { changeGrade, getGrades } from '@/module/account/me'
import { useLogout } from '@/module/auth/hook'
import type { Grade } from '@/module/auth/types'
import { useSyncStatus } from '@/module/progress/sync'
import { inviteCode } from '@/module/subscribe/invite'
import { DARK_ENABLED, useThemeStore, type Theme } from '@/lib/theme'
import { useSubscribeSheet } from '@/module/subscribe/store'


const card = 'rounded-3xl bg-card p-4 shadow-sheet-card'
const btn =
  'flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary text-[15px] font-black text-primary-foreground shadow-[0_3px_0_#b8361d] active:translate-y-0.5 active:shadow-none disabled:opacity-50'

// /account — حسابي: رقمه وصفّه، تقرير أسبوعي للأهل على واتساب، ادعُ صديقك، وتفعيل كود اشتراك.
export default function Account() {
  const t = useT()
  const phone = useAuthStore((s) => s.phone)
  const fullName = useAuthStore((s) => s.fullName)
  const grade = useHomeStore((s) => s.grade)
  const sections = useProgress((s) => s.sections)
  const mistakes = sortedMistakes(useMistakes((s) => s.items)).length
  const parent = useParent()
  const showSubscribe = useSubscribeSheet((s) => s.show)
  const [copied, setCopied] = useState(false)
  const [gradeOpen, setGradeOpen] = useState(false)
  const { theme, setTheme } = useThemeStore()
  const owned = useOwned()
  const subscriptions = useHomeStore((s) => s.subscriptions)
  const mine = SUBJECTS_BY_GRADE[grade].filter((s) => owned.includes(s.id))
  // Earliest subscription in this grade = subscribed since
  const firstBuy = subscriptions.filter((s) => s.grade === grade).sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt))[0]
  const since = firstBuy && new Date(firstBuy.startsAt).toLocaleDateString('ar-SY-u-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' })

  const parentLocal = normalizePhone(parent.phone)
  const w = weekStats(sections, mistakes)
  const days = daysUntil(useExamDate(grade).at)
  const report = [
    t('report.msg.title'),
    t('report.msg.days', { days: w.days }),
    t('report.msg.sections', { sections: w.sections, pct: w.pct }),
    t('report.msg.lessons', { week: w.lessonsWeek, done: w.lessons, total: w.total }),
    t('report.msg.mistakes', { mistakes: w.mistakes }),
    t('report.msg.exam', { days }),
  ].join('\n')

  const code = inviteCode(phone)
  const invite = t('invite.msg', { code })
  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ text: invite })
        return
      } catch {
        /* أغلق المشاركة */
      }
    }
    window.open(waLink(invite), '_blank')
  }

  return (
    <main className="pb-[calc(env(safe-area-inset-bottom)+7.5rem)] desk:pb-12">
      <PageHeader title={t('nav.account')} back={false} />

      <div className="flex flex-col gap-4 px-4 pt-5">
        {/* الطالب */}
        <section className={`${card} flex items-center gap-3`}>
          {/* Profile photo: tap to add / change / remove, with a crop step */}
          <AvatarButton size={56} />
          {/* The name, then the number with its code */}
          <div className="min-w-0 flex-1 leading-tight">
            {fullName && <p className="truncate text-lg font-black">{fullName}</p>}
            {phone && <PhoneLine phone={phone} big={!fullName} />}
          </div>
          {/* The grade lives on the server (PATCH /me/): changing it changes the content too */}
          <button type="button" onClick={() => setGradeOpen(true)} className="h-9 shrink-0 rounded-full border border-rule px-3 text-[13px] font-black text-primary active:bg-sheet-card">
            {t('profile.changeGrade')}
          </button>
        </section>
        {gradeOpen && <GradeSheet onClose={() => setGradeOpen(false)} />}

        <SyncStatus />

        {/* اشتراكاتي: المواد المفعّلة كشرايح صغيرة (مو سطر لكل مادة)، وتحتها المشتريات وتفعيل كود */}
        <section className={card}>
          <div className="flex items-center gap-2">
            <IconRenderer name="subscription_outlined" width={24} height={24} className="text-primary" />
            <h2 className="flex-1 text-[17px] font-black">{t('subscribe.mine.title')}</h2>
            {mine.length > 0 && <span className="shrink-0 rounded-full bg-good-soft px-2.5 py-1 text-xs font-black text-good">{t('subscribe.mine.active')}</span>}
          </div>
          {mine.length ? (
            <>
              <ul className="mt-3 grid grid-cols-2 gap-2">
                {mine.map((s) => (
                  <li key={s.id} className="flex min-w-0 items-center gap-2 rounded-xl bg-surface p-2">
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-soft ring-1 ring-soft-edge text-primary">
                      <IconRenderer name={s.icon} width={18} height={18} />
                    </span>
                    <span className="truncate text-sm font-bold">{t(`subjects.${s.id}`)}</span>
                  </li>
                ))}
              </ul>
              {since && <p className="mt-2 px-1 text-xs text-ink-3">{t('subscribe.mine.since', { date: since })}</p>}
            </>
          ) : (
            <p className="mt-1 text-sm text-ink-3">{t('subscribe.mine.empty')}</p>
          )}
          <div className="mt-3 flex flex-col divide-y divide-rule overflow-hidden rounded-2xl bg-surface">
            <button type="button" onClick={() => showSubscribe({ step: 'code' })} className="flex items-center justify-between px-3 py-3 text-start text-sm font-black text-primary">
              {t('subscribe.haveCode')}
              <IconRenderer name="arrow_left_outlined" width={18} height={18} />
            </button>
            <Link to="/account/purchases" className="flex items-center justify-between px-3 py-3 text-sm font-black text-ink-2">
              {t('purchases.link')}
              <IconRenderer name="arrow_left_outlined" width={18} height={18} className="text-ink-3" />
            </Link>
          </div>
        </section>

        {/* التقرير الأسبوعي للأهل */}
        <section className={card}>
          <div className="flex items-center gap-2">
            <IconRenderer name="report_outlined" width={24} height={24} className="text-primary" />
            <h2 className="text-[17px] font-black">{t('report.title')}</h2>
          </div>
          <p className="mt-1 text-sm text-ink-3">{t('report.hint')}</p>

          <ul className="mt-3 grid grid-cols-3 gap-2 text-center">
            {[
              [w.days + '/7', t('report.daysLabel')],
              [w.sections, t('report.sectionsLabel')],
              [w.pct + '%', t('report.pctLabel')],
            ].map(([v, l]) => (
              <li key={String(l)} className="rounded-2xl bg-surface py-2.5">
                <span dir="ltr" className="block text-lg font-black text-primary tabular-nums">
                  {v}
                </span>
                <span className="block text-[11px] font-bold text-ink-3">{l}</span>
              </li>
            ))}
          </ul>

          {/* Same country picker as the login: Syria by default (a parent abroad gets the report too) */}
          <div className="mt-4">
            <label htmlFor="parent-phone" className="text-sm font-bold text-ink-2">
              {t('report.parentLabel')}
            </label>
            <div className="mt-1.5">
              <PhoneInput id="parent-phone" autoComplete="off" value={parent.phone} onChange={parent.setPhone} />
            </div>
          </div>
          <a
            href={parentLocal ? waLink(report, parentLocal.slice(1)) : undefined}
            target="_blank"
            rel="noreferrer"
            aria-disabled={!parentLocal}
            className={`${btn} mt-3 ${parentLocal ? '' : 'pointer-events-none opacity-50'}`}
          >
            <IconRenderer name="whatsapp_outlined" width={20} height={20} />
            {t('report.send')}
          </a>
        </section>

        {/* ادعُ صديقك */}
        <section className={card}>
          <div className="flex items-center gap-2">
            <IconRenderer name="gift_outlined" width={24} height={24} className="text-primary" />
            <h2 className="text-[17px] font-black">{t('invite.title')}</h2>
          </div>
          <p className="mt-1 text-sm text-ink-3">{t('invite.hint')}</p>
          <button
            type="button"
            onClick={async () => {
              await navigator.clipboard?.writeText(code).catch(() => {})
              setCopied(true)
              setTimeout(() => setCopied(false), 1500)
            }}
            className="mt-3 flex h-14 w-full items-center justify-between rounded-2xl border-2 border-dashed border-primary/40 bg-surface px-4"
          >
            <span dir="ltr" className="text-xl font-black tracking-[0.25em] text-primary">
              {code}
            </span>
            <span className="flex items-center gap-1 text-xs font-bold text-ink-3">
              <IconRenderer name="copy_outlined" width={16} height={16} />
              {t(copied ? 'invite.copied' : 'invite.copy')}
            </span>
          </button>
          <button type="button" onClick={share} className={`${btn} mt-3`}>
            <IconRenderer name="share_outlined" width={20} height={20} />
            {t('invite.share')}
          </button>
        </section>

        {/* المظهر: فاتح / داكن (نفس student). Hidden while dark mode is off */}
        {DARK_ENABLED && (
        <section className={`${card} flex items-center gap-3`}>
          <IconRenderer name="palette_outlined" width={24} height={24} className="text-primary" />
          <span className="flex-1 text-[15px] font-black">{t('theme.title')}</span>
          <div role="radiogroup" aria-label={t('theme.title')} className="flex shrink-0 rounded-full bg-surface p-1 ring-1 ring-rule">
            {(['light', 'dark'] as Theme[]).map((th) => (
              <button
                key={th}
                type="button"
                role="radio"
                aria-checked={theme === th}
                onClick={() => setTheme(th)}
                className={`flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-bold transition-colors ${theme === th ? 'bg-primary text-primary-foreground' : 'text-ink-3'}`}
              >
                <IconRenderer name={th === 'light' ? 'morning_sun_outlined' : 'moon_outlined'} width={18} height={18} />
                {t(`theme.${th}`)}
              </button>
            ))}
          </div>
        </section>
        )}

        <LogoutRow />
      </div>
    </main>
  )
}

// The student's number with its code: "+963 995 323 940"
function PhoneLine({ phone, big }: { phone: string; big: boolean }) {
  return (
    <p dir="ltr" className={`truncate text-end whitespace-nowrap tabular-nums ${big ? 'text-lg font-black' : 'mt-1 text-sm text-ink-3'}`}>
      {formatPhone(phone)}
    </p>
  )
}

// Is everything saved on the server? Syncing runs silently whenever there is internet; this only reports it.
function SyncStatus() {
  const t = useT()
  const { waiting, online, sending } = useSyncStatus()
  const done = waiting === 0
  const text = done ? t('sync.done') : sending ? t('sync.sending') : t(online ? 'sync.waitingOnline' : 'sync.waitingOffline', { n: waiting })
  return (
    <section className={`${card} flex items-center gap-3`}>
      <span className={`grid size-10 shrink-0 place-items-center rounded-full ${done ? 'bg-good-soft text-good' : 'bg-soft text-primary ring-1 ring-soft-edge'}`}>
        <IconRenderer name={done ? 'tick_outlined' : 'refresh_outlined'} width={22} height={22} className={sending ? 'animate-spin' : undefined} />
      </span>
      <div className="min-w-0 leading-tight">
        <p className="text-[15px] font-black">{t('sync.title')}</p>
        <p className="mt-1 text-sm text-ink-3">{text}</p>
      </div>
    </section>
  )
}

// «تسجيل الخروج»: answers not sent yet stay on the phone, tied to the student; say so before they leave
function LogoutRow() {
  const t = useT()
  const waiting = useSyncStatus((s) => s.waiting)
  const [confirm, setConfirm] = useState(false)
  return (
    <section className={card}>
      <button type="button" onClick={() => setConfirm(true)} className="flex w-full items-center gap-3 text-start">
        <IconRenderer name="logout_outlined" width={24} height={24} className="shrink-0 text-bad" />
        <span className="flex-1 text-[15px] font-black text-bad">{t('profile.logout')}</span>
      </button>
      {waiting > 0 && <p className="mt-2 text-[13px] font-bold text-ink-3">{t('profile.logoutWaiting', { n: waiting })}</p>}
      {confirm && <LogoutSheet onClose={() => setConfirm(false)} />}
    </section>
  )
}

// Asks before signing out (only a question, no text): it clears the student's data from this phone (account/clear-student.ts).
// Backdrop like student's dialogs and drawers: a light tint with a slight blur.
function LogoutSheet({ onClose }: { onClose: () => void }) {
  const t = useT()
  const logout = useLogout()
  const [busy, setBusy] = useState(false)
  return (
    <div className="fixed inset-0 z-50 flex items-end sheet-wrap" role="dialog" aria-modal="true" aria-label={t('profile.logoutTitle')}>
      <button
        type="button"
        aria-label={t('profile.logoutCancel')}
        onClick={() => !busy && onClose()}
        className="absolute inset-0 animate-[fade-in_0.2s_ease-out] sheet-backdrop"
      />
      <div className="relative w-full sheet-panel animate-[sheet-up_0.4s_cubic-bezier(0.2,0.9,0.3,1)] rounded-t-3xl bg-card px-5 pt-2.5 pb-[calc(env(safe-area-inset-bottom)+16px)] text-ink shadow-[0_-6px_24px_rgb(0_0_0/0.08)]">
        <span className="mx-auto mb-5 block h-1.5 w-12 rounded-full bg-rule" />
        <div className="flex items-center justify-center gap-2.5">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-destructive/10 text-destructive">
            <IconRenderer name="logout_outlined" width={22} height={22} />
          </span>
          <h2 className="text-lg font-black">{t('profile.logoutTitle')}</h2>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-2.5">
          <button type="button" disabled={busy} onClick={onClose} className="h-12 rounded-2xl border border-rule bg-card text-[15px] font-black text-ink-2 disabled:opacity-50 active:scale-[0.98]">
            {t('profile.logoutCancel')}
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={async () => {
              setBusy(true)
              await logout()
            }}
            className="h-12 rounded-2xl bg-destructive text-[15px] font-black text-white disabled:opacity-60 active:scale-[0.98]"
          >
            {busy ? t('profile.logoutPending') : t('profile.logout')}
          </button>
        </div>
      </div>
    </div>
  )
}

// تغيير الصف: published grades from the server; subscriptions belong to their grade, so warn when there are some
function GradeSheet({ onClose }: { onClose: () => void }) {
  const t = useT()
  const current = useHomeStore((s) => s.grade)
  const subs = useHomeStore((s) => s.subscriptions)
  const [grades, setGrades] = useState<{ id: Grade; name: string }[] | null>(null)
  const [pick, setPick] = useState<Grade>(current)
  const [state, setState] = useState<'idle' | 'saving' | 'failed'>('idle')
  useEffect(() => {
    getGrades().then(setGrades, () => setGrades([]))
  }, [])
  const hasSubs = subs.some((s) => s.grade === current)
  const save = async () => {
    if (pick === current) return onClose()
    setState('saving')
    try {
      await changeGrade(pick)
      onClose()
    } catch {
      setState('failed')
    }
  }
  return (
    <div className="fixed inset-0 z-50 flex items-end sheet-wrap" role="dialog" aria-modal="true" aria-label={t('profile.gradeTitle')}>
      <button type="button" aria-label={t('home.close')} onClick={onClose} className="absolute inset-0 animate-[fade-in_0.2s_ease-out] sheet-backdrop" />
      <div className="relative w-full sheet-panel animate-[sheet-up_0.4s_cubic-bezier(0.2,0.9,0.3,1)] rounded-t-3xl bg-card px-5 pt-2.5 pb-[calc(env(safe-area-inset-bottom)+16px)] text-ink">
        <span className="mx-auto mb-4 block h-1.5 w-12 rounded-full bg-rule" />
        <h2 className="text-xl font-black">{t('profile.gradeTitle')}</h2>
        <div role="radiogroup" className="mt-4 flex flex-col gap-2">
          {grades === null
            ? // Loading: the same rows, as placeholders
              Array.from({ length: 2 }, (_, i) => <span key={i} className="block h-12 animate-pulse rounded-2xl bg-ink/8" />)
            : grades.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  role="radio"
                  aria-checked={pick === g.id}
                  onClick={() => setPick(g.id)}
                  className={`flex h-12 items-center justify-between rounded-2xl border px-4 text-[15px] font-black ${pick === g.id ? 'border-primary bg-soft text-primary' : 'border-rule'}`}
                >
                  {g.name}
                  {pick === g.id && <IconRenderer name="tick_outlined" width={18} height={18} />}
                </button>
              ))}
        </div>
        {hasSubs && pick !== current && <p className="mt-3 rounded-2xl bg-soft px-3 py-2.5 text-[13px] leading-6 font-bold text-ink-2 ring-1 ring-soft-edge">{t('profile.gradeWarn', { grade: t(`grades.${current}`) })}</p>}
        {state === 'failed' && <p className="mt-3 text-[13px] font-bold text-bad">{t('profile.gradeFailed')}</p>}
        <button type="button" disabled={state === 'saving'} onClick={save} className={`${btn} mt-5`}>
          {state === 'saving' ? t('profile.gradeSaving') : t('profile.gradeSave')}
        </button>
      </div>
    </div>
  )
}
