import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import { SUBJECT_PRICE, type SubjectId } from '@/module/home/data'
import { useSubscribeSheet } from './store'

// سطر واحد فوق دروس المادة قبل الاشتراك: الدروس ظاهرة ومقفلة إلا الأول، وهون بيشترك ليفتحها كلها
export default function SubscribeStrip({ subject }: { subject: SubjectId }) {
  const t = useT()
  const show = useSubscribeSheet((s) => s.show)
  return (
    <button
      type="button"
      onClick={() => show({ subjects: [subject] })}
      className="mb-4 flex w-full items-center gap-2.5 rounded-2xl bg-primary/8 px-3 py-2.5 text-start ring-1 ring-primary/20 transition active:scale-[0.98]"
    >
      <IconRenderer name="lock_outlined" width={20} height={20} className="shrink-0 text-primary" />
      <span className="min-w-0 flex-1 leading-tight">
        <span className="block text-sm font-black">{t('home.lockedAll')}</span>
        <span className="block text-xs text-ink-3">{t('home.price', { price: SUBJECT_PRICE })}</span>
      </span>
      <span className="shrink-0 rounded-full bg-primary px-4 py-1.5 text-sm font-black text-primary-foreground">{t('home.subscribe')}</span>
    </button>
  )
}
