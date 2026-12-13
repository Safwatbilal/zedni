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
import { EXAM_DATE, SUBJECTS_BY_GRADE } from '@/module/home/data'
import { useHomeStore, useOwned } from '@/module/home/store'
import { useMistakes } from '@/module/lesson/mistakes'
import { useProgress } from '@/module/lesson/progress'
import { inviteCode } from '@/module/subscribe/invite'
import { useThemeStore, type Theme } from '@/lib/theme'
import { useSubscribeSheet } from '@/module/subscribe/store'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

/** رقم ولي الأمر للتقرير الأسبوعي (بالجهاز، لحد ما يصير بالحساب ويبعته السيرفر لحاله كل أسبوع) */
const useParent = create<{ phone: string; setPhone: (p: string) => void }>()(
  persist((set) => ({ phone: '', setPhone: (phone) => set({ phone }) }), { name: 'miras:parent' }),
)

const card = 'rounded-3xl bg-sheet-card p-4 shadow-sheet-card'
const btn =
  'flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary text-[15px] font-black text-primary-foreground shadow-[0_3px_0_#b8361d] active:translate-y-0.5 active:shadow-none disabled:opacity-50'

// /account — حسابي: رقمه وصفّه، تقرير أسبوعي للأهل على واتساب، ادعُ صديقك، وتفعيل كود اشتراك.
export default function Account() {
  const t = useT()
  const phone = useAuthStore((s) => s.phone)
  const grade = useHomeStore((s) => s.grade)
  const sections = useProgress((s) => s.sections)
  const mistakes = Object.keys(useMistakes((s) => s.items)).length
  const parent = useParent()
  const showSubscribe = useSubscribeSheet((s) => s.show)
  const [copied, setCopied] = useState(false)
  const { theme, setTheme } = useThemeStore()
  const owned = useOwned()
  const purchases = useHomeStore((s) => s.purchases)
  const mine = SUBJECTS_BY_GRADE[grade].filter((s) => owned.includes(s.id))

  const parentLocal = normalizePhone(parent.phone)
  const w = weekStats(sections, mistakes)
  const days = daysUntil(EXAM_DATE[grade])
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
    <main className="pb-[calc(env(safe-area-inset-bottom)+7.5rem)]">
      <PageHeader title={t('nav.account')} back={false} />

      <div className="flex flex-col gap-4 px-4 pt-5">
        {/* الطالب */}
        <section className={`${card} flex items-center gap-3`}>
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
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

        {/* اشتراكاتي: شو اشترى الطالب وإيمتى، وحقّه بالتحديثات */}
        <section className={card}>
          <div className="flex items-center gap-2">
            <IconRenderer name="subscription_outlined" width={24} height={24} className="text-primary" />
            <h2 className="text-[17px] font-black">{t('subscribe.mine.title')}</h2>
          </div>
          {mine.length ? (
            <ul className="mt-3 flex flex-col gap-2">
              {mine.map((s) => {
                // أول إيصال فيه المادة = تاريخ الاشتراك فيها
                const first = [...purchases].reverse().find((p) => p.grade === grade && p.subjects.includes(s.id))
                return (
                  <li key={s.id} className="flex items-center gap-3 rounded-2xl bg-surface p-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
                      <IconRenderer name={s.icon} width={22} height={22} />
                    </span>
                    <span className="min-w-0 flex-1 leading-tight">
                      <span className="block text-[15px] font-black">{t(`subjects.${s.id}`)}</span>
                      {first && (
                        <span className="mt-0.5 block text-xs text-ink-3">
                          {t('subscribe.mine.since', { date: new Date(first.at).toLocaleDateString('ar-SY-u-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' }) })}
                        </span>
                      )}
                    </span>
                    <span className="shrink-0 rounded-full bg-primary/12 px-2.5 py-1 text-xs font-black text-primary">{t('subscribe.mine.active')}</span>
                  </li>
                )
              })}
            </ul>
          ) : (
            <p className="mt-1 text-sm text-ink-3">{t('subscribe.mine.empty')}</p>
          )}
          <Link to="/account/purchases" className="mt-3 flex items-center justify-between rounded-2xl bg-surface px-3 py-3 text-sm font-black text-primary">
            {t('purchases.link')}
            <IconRenderer name="arrow_left_outlined" width={18} height={18} />
          </Link>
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
        <section className={`${card} relative`}>
          <span aria-hidden className="tape absolute -top-3 end-8 h-6 w-20 rotate-[4deg]" />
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

        {/* كود اشتراك */}
        <button type="button" onClick={() => showSubscribe({ step: 'code' })} className={`${card} flex items-center gap-3 text-start`}>
          <IconRenderer name="subscription_outlined" width={24} height={24} className="text-primary" />
          <span className="flex-1 text-[15px] font-black">{t('subscribe.haveCode')}</span>
          <IconRenderer name="arrow_left_outlined" width={18} height={18} className="text-ink-3" />
        </button>
      </div>
    </main>
  )
}
