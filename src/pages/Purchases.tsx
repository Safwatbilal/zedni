import { Link } from 'react-router-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import PageHeader from '@/layout/PageHeader'
import { waLink, WHATSAPP_NUMBER } from '@/lib/contact'
import { useT } from '@/lib/i18n'
import { useHomeStore, type Subscription } from '@/module/home/store'
import Guarantee from '@/module/subscribe/Guarantee'

const fmtDate = (at: string, time = true) =>
  new Date(at).toLocaleString('ar-SY-u-nu-latn', { day: 'numeric', month: 'long', year: 'numeric', ...(time && { hour: 'numeric', minute: '2-digit' }) })

/** Subjects opened by one code share their start: one receipt per activation, newest first */
function byActivation(list: Subscription[]) {
  const groups = new Map<string, Subscription[]>()
  for (const s of list) groups.set(s.startsAt, [...(groups.get(s.startsAt) ?? []), s])
  return [...groups.values()].sort((a, b) => Date.parse(b[0].startsAt) - Date.parse(a[0].startsAt))
}

// /account/purchases — مشترياتي: one receipt per activated code (subjects, grade, when, until when), from the
// server's subscriptions, and the code's rules (once, for your number only).
export default function Purchases() {
  const t = useT()
  const receipts = byActivation(useHomeStore((s) => s.subscriptions))

  return (
    <main className="pb-[calc(env(safe-area-inset-bottom)+7.5rem)] desk:pb-12">
      <PageHeader title={t('purchases.title')} />
      <div className="flex flex-col gap-5 px-4 pt-5">
        {receipts.length === 0 ? (
          <div className="rounded-3xl bg-card p-6 text-center shadow-sheet-card">
            <p className="text-lg font-black">{t('purchases.empty')}</p>
            <p className="mt-1 text-sm text-ink-3">{t('subscribe.mine.empty')}</p>
            <Link to="/home" className="mt-4 inline-block text-sm font-black text-primary">
              {t('purchases.browse')}
            </Link>
          </div>
        ) : (
          receipts.map((group) => <Receipt key={group[0].startsAt} group={group} />)
        )}

        {/* شروط كود التفعيل */}
        <section className="rounded-3xl bg-card p-4 shadow-sheet-card">
          <h2 className="flex items-center gap-2 text-[17px] font-black">
            <IconRenderer name="password_outlined" width={22} height={22} className="text-primary" />
            {t('purchases.rules.title')}
          </h2>
          <ul className="mt-2 flex flex-col gap-1.5">
            {(['once', 'device', 'move'] as const).map((k) => (
              <li key={k} className="flex gap-2 text-[13px] leading-snug text-ink-2">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                {t(`purchases.rules.${k}`)}
              </li>
            ))}
          </ul>
        </section>

        <Guarantee />

        <a
          href={waLink(t('purchases.helpMsg'), WHATSAPP_NUMBER)}
          target="_blank"
          rel="noreferrer"
          className="flex h-12 items-center justify-center gap-2 rounded-full border-2 border-primary text-[15px] font-black text-primary active:scale-[0.98]"
        >
          <IconRenderer name="whatsapp_outlined" width={20} height={20} />
          {t('purchases.help')}
        </a>
      </div>
    </main>
  )
}

// إيصال واحد: ورقة بيضا بلاصق، وسطور مفصولة بخط متقطّع متل الإيصال
function Receipt({ group }: { group: Subscription[] }) {
  const t = useT()
  const first = group[0]
  const rows: [string, string][] = [
    [t('purchases.row.what'), group.map((s) => t(`subjects.${s.subject}`)).join('، ')],
    [t('purchases.row.grade'), t(`grades.${first.grade}`)],
    [t('purchases.row.date'), fmtDate(first.startsAt)],
    [t('purchases.row.until'), first.expiresAt ? fmtDate(first.expiresAt, false) : t('purchases.noEnd')],
  ]
  return (
    <section className="relative rounded-3xl bg-card p-4 shadow-[0_2px_10px_rgb(11_14_18/0.08)] ring-1 ring-rule/60">
      <span aria-hidden className="tape absolute -top-3 start-8 h-6 w-20 -rotate-[3deg]" />
      <div className="flex items-center justify-between">
        <h2 className="text-[17px] font-black">{t('purchases.receipt')}</h2>
        <span className="flex items-center gap-1 rounded-full bg-soft ring-1 ring-soft-edge px-2.5 py-1 text-xs font-black text-primary">
          <IconRenderer name="tick_outlined" width={14} height={14} />
          {t('subscribe.mine.active')}
        </span>
      </div>
      <dl className="mt-3">
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-start justify-between gap-4 border-t border-dashed border-rule py-2.5 text-sm">
            <dt className="shrink-0 text-ink-3">{k}</dt>
            <dd className="text-end font-bold">
              {v}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
