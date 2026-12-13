import { useState } from 'react'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'

// حق الطالب بالاشتراك: شو بيشمل، وإنو كل تحديث جديد بالمادة بيوصله بلا دفع زيادة.
// بيطلع قبل الدفع (لوحة الاشتراك)، وبعد التفعيل، وبـ «مشترياتي».
// compact: نقطتين قصار (التحديثات + الكود) وزر «التفاصيل» بيفتح الكل، لتضل اللوحة بلا سكرول.
const POINTS = ['all', 'updates', 'account', 'support'] as const
const SHORT = ['updates', 'code'] as const

export default function Guarantee({ className, compact }: { className?: string; compact?: boolean }) {
  const t = useT()
  const [open, setOpen] = useState(false)
  const short = compact && !open
  return (
    <section className={cn('rounded-2xl bg-primary/6 p-3 ring-1 ring-primary/15', className)}>
      <div className="flex items-center justify-between gap-2">
        <p className="flex items-center gap-1.5 text-sm font-black text-primary">
          <IconRenderer name="success_outlined" width={18} height={18} />
          {t('subscribe.guarantee.title')}
        </p>
        {compact && (
          <button type="button" onClick={() => setOpen((o) => !o)} className="text-xs font-bold text-primary underline underline-offset-4">
            {t(open ? 'subscribe.guarantee.less' : 'subscribe.guarantee.more')}
          </button>
        )}
      </div>
      <ul className="mt-2 flex flex-col gap-1.5">
        {(short ? SHORT.map((k) => `short.${k}`) : POINTS).map((k) => (
          <li key={k} className="flex gap-2 text-[13px] leading-snug text-ink-2">
            <IconRenderer name="tick_outlined" width={16} height={16} className="mt-0.5 shrink-0 text-primary" />
            <span className={k.endsWith('updates') ? 'font-bold text-ink' : undefined}>{t(`subscribe.guarantee.${k}`)}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
