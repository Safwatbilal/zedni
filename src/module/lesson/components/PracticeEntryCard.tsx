import { Link } from 'react-router-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { useOwned } from '@/module/home/store'
import { useSubscribeSheet } from '@/module/subscribe/store'
import type { PaperSubject } from '../paper-subjects'

// مدخل «تدرّب على أسئلة الفحص» (العلوم، التربية الدينية): بصفحة المادة (الكتاب كله) وبصفحة الوحدة (هالوحدة محددة)
// Locked without a subscription to the subject (even the free lesson's questions): tapping opens the subscribe page (2026-12-16)
export default function PracticeEntryCard({ ps, unit, className }: { ps: PaperSubject; unit?: number; className?: string }) {
  const t = useT()
  const nums = [...new Set(ps.questions.map((q) => q.qn ?? q.n))]
  const owned = useOwned().includes(ps.id)
  const showSubscribe = useSubscribeSheet((s) => s.show)
  const cls = cn('relative flex w-full items-center gap-3 overflow-hidden rounded-2xl bg-soft p-4 text-start text-ink shadow-sheet-card ring-1 ring-soft-edge active:scale-[0.98]', className)
  const inner = (
    <>
      <span className={cn('grid size-12 shrink-0 place-items-center rounded-xl', owned ? 'bg-primary text-primary-foreground' : 'bg-locked text-ink-3')}>
        <IconRenderer name={owned ? 'test_outlined' : 'lock_outlined'} width={24} height={24} />
      </span>
      <span className="min-w-0 flex-1 leading-tight">
        <span className="block text-[16px] font-black">{t('sciExam.practiceTitle')}</span>
        <span className="mt-1 block text-[13px] text-ink-2">{t(unit ? `${ps.tk}.practiceUnitText` : `${ps.tk}.practiceText`)}</span>
        {/* أرقام أسئلة الورقة متل رؤوسها */}
        <span className="mt-2 flex gap-1" dir="rtl">
          {nums.map((n) => (
            <span key={n} className="grid size-5 place-items-center rounded-md bg-surface text-[11px] text-primary ring-1 ring-soft-edge font-black tabular-nums">
              {n}
            </span>
          ))}
        </span>
      </span>
      <IconRenderer name="arrow_left_outlined" width={20} height={20} className="shrink-0 text-primary" />
    </>
  )
  return owned ? (
    <Link to={`/subject/${ps.id}/practice${unit ? `?units=${unit}` : ''}`} className={cls}>
      {inner}
    </Link>
  ) : (
    <button type="button" onClick={() => showSubscribe({ subjects: [ps.id] })} className={cls}>
      {inner}
    </button>
  )
}
