import { Link } from 'react-router-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'

/** بطاقة أخطاء: كم سؤال غلط فيه الطالب، وزر يصحّحها. compact = سطر واحد خفيف (بصفحة الدرس) */
export default function MistakesCard({
  title,
  count,
  hint,
  to,
  cta,
  compact,
}: {
  title: string
  count: number
  hint?: string
  to: string
  cta: string
  compact?: boolean
}) {
  const t = useT()
  if (compact)
    return (
      <Link
        to={to}
        className="mx-4 mt-4 flex items-center gap-2.5 rounded-2xl bg-bad-soft/70 px-3 py-2.5 transition active:scale-[0.98]"
      >
        <IconRenderer name="redo_outlined" width={20} height={20} className="shrink-0 text-bad" />
        <span className="min-w-0 flex-1 truncate text-sm font-bold">
          {title} <span className="text-bad">· {t('mistakes.count', { n: count })}</span>
        </span>
        <span className="flex shrink-0 items-center gap-0.5 text-sm font-black text-bad">
          {cta}
          <IconRenderer name="arrow_left_outlined" width={16} height={16} />
        </span>
      </Link>
    )
  return (
    <section className="mx-4 mt-4 rounded-3xl border-2 border-bad/25 bg-bad-soft p-4">
      <div className="flex items-center gap-3">
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#b8361d] text-white">
          <IconRenderer name="redo_outlined" width={24} height={24} />
        </span>
        <div className="min-w-0 flex-1 leading-tight">
          <p className="text-[17px] font-black">{title}</p>
          <p className="mt-1 text-sm font-bold text-bad">{t('mistakes.count', { n: count })}</p>
        </div>
      </div>
      {hint && <p className="mt-3 text-[13px] leading-relaxed text-ink-2">{hint}</p>}
      <Link
        to={to}
        className="mt-3 flex h-12 items-center justify-center gap-2 rounded-2xl bg-[#b8361d] text-[16px] font-black text-white shadow-[0_3px_0_#8a2814] active:translate-y-0.5"
      >
        {cta}
        <IconRenderer name="arrow_left_outlined" width={18} height={18} />
      </Link>
    </section>
  )
}
