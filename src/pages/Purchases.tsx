import { Link } from 'react-router-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import PageHeader from '@/layout/PageHeader'
import { waLink, WHATSAPP_NUMBER } from '@/lib/contact'
import { deviceId } from '@/lib/device'
import { useT } from '@/lib/i18n'
import { useHomeStore, type Purchase } from '@/module/home/store'
import Guarantee from '@/module/subscribe/Guarantee'

const fmtDate = (at: number) =>
  new Date(at).toLocaleString('ar-SY-u-nu-latn', { day: 'numeric', month: 'long', year: 'numeric', hour: 'numeric', minute: '2-digit' })

/** الكود ما بينعرض كامل: أول حرفين وآخر حرفين */
const maskCode = (c: string) => (c.length > 4 ? `${c.slice(0, 2)}••••${c.slice(-2)}` : c)

// /account/purchases — مشترياتي: إيصال لكل كود انفعّل (شو اشترى، بكم، إيمتى، على أي جهاز)،
// وشروط الكود (مرة وحدة، جهاز واحد) وحقّه بالتحديثات.
export default function Purchases() {
  const t = useT()
  const purchases = useHomeStore((s) => s.purchases)

  return (
    <main className="pb-[calc(env(safe-area-inset-bottom)+7.5rem)] md:pb-12">
      <PageHeader title={t('purchases.title')} />
      <div className="flex flex-col gap-5 px-4 pt-5">
        {purchases.length === 0 ? (
          <div className="rounded-3xl bg-card p-6 text-center shadow-sheet-card">
            <p className="text-lg font-black">{t('purchases.empty')}</p>
            <p className="mt-1 text-sm text-ink-3">{t('subscribe.mine.empty')}</p>
            <Link to="/home" className="mt-4 inline-block text-sm font-black text-primary">
              {t('purchases.browse')}
            </Link>
          </div>
        ) : (
          purchases.map((p) => <Receipt key={p.at} p={p} />)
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
function Receipt({ p }: { p: Purchase }) {
  const t = useT()
  const here = p.device === deviceId()
  const rows: [string, string][] = [
    [t('purchases.row.what'), p.bundle ? t('home.banners.bundle.title') : p.subjects.map((id) => t(`subjects.${id}`)).join('، ')],
    ...(p.bundle ? [[t('purchases.row.subjects'), p.subjects.map((id) => t(`subjects.${id}`)).join('، ')] as [string, string]] : []),
    [t('purchases.row.grade'), t(`grades.${p.grade}`)],
    [t('purchases.row.price'), t('home.price', { price: p.price })],
    [t('purchases.row.date'), fmtDate(p.at)],
    [t('purchases.row.code'), maskCode(p.code)],
    [t('purchases.row.device'), t(here ? 'purchases.thisDevice' : 'purchases.otherDevice')],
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
            <dd className="text-end font-bold" dir={k === t('purchases.row.code') ? 'ltr' : undefined}>
              {v}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
