import { useState } from 'react'
import { Link } from 'react-router-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import PageHeader from '@/layout/PageHeader'
import { waLink } from '@/lib/contact'
import { useT } from '@/lib/i18n'
import { formatPhone, normalizePhone } from '@/lib/phone'
import { weekStats } from '@/module/account/weekly'
import { useAuthStore } from '@/module/auth/store/auth-store'
import { daysUntil } from '@/module/home/plan'
import { SUBJECTS_BY_GRADE } from '@/module/home/data'
import { useExamDate } from '@/module/home/exam-dates'
import { useHomeStore, useOwned } from '@/module/home/store'
import { sortedMistakes, useMistakes } from '@/module/lesson/mistakes'
import { useProgress } from '@/module/lesson/progress'
import { useSyncStatus } from '@/module/progress/sync'
import { inviteCode } from '@/module/subscribe/invite'
import { useThemeStore, type Theme } from '@/lib/theme'
import { useSubscribeSheet } from '@/module/subscribe/store'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

/** رقم ولي الأمر للتقرير الأسبوعي (بالجهاز، لحد ما يصير بالحساب ويبعته السيرفر لحاله كل أسبوع) */
const useParent = create<{ phone: string; setPhone: (p: string) => void }>()(
  persist((set) => ({ phone: '', setPhone: (phone) => set({ phone }) }), { name: 'zedni:parent' }),
)

const card = 'rounded-3xl bg-card p-4 shadow-sheet-card'
const btn =
  'flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary text-[15px] font-black text-primary-foreground shadow-[0_3px_0_#b8361d] active:translate-y-0.5 active:shadow-none disabled:opacity-50'

// /account — حسابي: رقمه وصفّه، تقرير أسبوعي للأهل على واتساب، ادعُ صديقك، وتفعيل كود اشتراك.
export default function Account() {
  const t = useT()
  const phone = useAuthStore((s) => s.phone)
  const grade = useHomeStore((s) => s.grade)
  const sections = useProgress((s) => s.sections)
  const mistakes = sortedMistakes(useMistakes((s) => s.items)).length
  const parent = useParent()
  const showSubscribe = useSubscribeSheet((s) => s.show)
  const [copied, setCopied] = useState(false)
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
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-soft text-primary ring-1 ring-soft-edge">
            <IconRenderer name="user_outlined" width={28} height={28} />
          </span>
          <div className="min-w-0 leading-tight">
            <p className="text-lg font-black">{t(`grades.${grade}`)}</p>
            {phone && (
              <p dir="ltr" className="mt-1 text-end text-sm text-ink-3">
                {formatPhone(phone)}
              </p>
            )}
          </div>
        </section>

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

          <label className="mt-4 block">
            <span className="text-sm font-bold text-ink-2">{t('report.parentLabel')}</span>
            <div dir="ltr" className="mt-1.5 flex h-12 items-center gap-2 rounded-2xl border border-rule bg-surface px-4 focus-within:border-primary">
              <span className="text-sm font-bold text-ink-3">+963</span>
              <input
                inputMode="tel"
                value={parent.phone}
                onChange={(e) => parent.setPhone(e.target.value)}
                placeholder="9XX XXX XXX"
                className="h-full min-w-0 flex-1 bg-transparent text-base font-bold outline-none"
              />
            </div>
          </label>
          <a
            href={parentLocal ? waLink(report, `963${parentLocal}`) : undefined}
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

        {/* المظهر: فاتح / داكن (نفس student) */}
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

      </div>
    </main>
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
