import { Link } from 'react-router-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { ORDINAL } from '../content/science/exam-questions'
import type { PaperQuestion } from '../paper-subjects'

/**
 * سؤال من ورقة فحص العلوم كبطاقة: رقمه الكبير، «السؤال الأول» وتعليمته متل الورقة، درجته بالفحص وكم بند فيه.
 * score = آخر درجة للطالب فيه (لو حلّه)، بشريط تقدّم أخضر.
 */
export default function ExamQuestionCard({
  q,
  count,
  score,
  to,
  onClick,
  locked,
  label,
}: {
  q: PaperQuestion
  /** راس القسم بدل «السؤال الأول» (الرياضيات: «أولاً — السؤال الأول»، «ثانياً — التمرينات») */
  label?: string
  count: number
  score?: { score: number; max: number }
  to?: string
  onClick?: () => void
  locked?: boolean
}) {
  const t = useT()
  const empty = count === 0
  const pct = score && score.max ? Math.round((score.score / score.max) * 100) : 0
  const inner = (
    <>
      <span
        className={cn(
          'relative grid size-13 shrink-0 place-items-center rounded-2xl text-[24px] font-black tabular-nums',
          empty ? 'bg-locked text-ink-3' : score ? 'bg-good-soft text-good' : 'bg-accent text-primary ring-1 ring-primary/20',
        )}
      >
        {q.qn ?? q.n}
        {score && (
          <span className="absolute -end-1 -top-1 grid size-5 place-items-center rounded-full bg-[#3f9a30] text-white ring-2 ring-surface">
            <IconRenderer name="tick_outlined" width={12} height={12} />
          </span>
        )}
      </span>
      <span className="min-w-0 flex-1 leading-tight">
        <span className={cn('block text-xs font-black', empty ? 'text-ink-3' : 'text-primary')}>{label ?? q.label ?? t('sciExam.qN', { ord: ORDINAL[(q.qn ?? q.n) - 1] })}</span>
        <span className={cn('mt-0.5 block text-[15px] leading-snug font-black', empty && 'text-ink-3')}>{q.title}</span>
        <span className="mt-2 flex flex-wrap items-center gap-1.5">
          <span className="rounded-full bg-surface px-2 py-0.5 text-[11px] font-bold text-ink-2 ring-1 ring-rule">{t('sciExam.examMarks', { n: q.marks })}</span>
          <span className="rounded-full bg-surface px-2 py-0.5 text-[11px] font-bold text-ink-2 ring-1 ring-rule">{t('sciExam.items', { n: count })}</span>
          {score && <span className="rounded-full bg-good-soft px-2 py-0.5 text-[11px] font-black text-good">{t('lesson.scoreShort', score)}</span>}
        </span>
        {score && (
          <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-ink/8">
            <span className="block h-full rounded-full bg-[#3f9a30]" style={{ width: `${Math.max(pct, 4)}%` }} />
          </span>
        )}
      </span>
      {!empty && <IconRenderer name={locked ? 'lock_outlined' : 'arrow_left_outlined'} width={20} height={20} className={cn('shrink-0', locked ? 'text-ink-3' : 'text-primary')} />}
    </>
  )
  const row = cn('flex w-full items-center gap-3 rounded-2xl p-3.5 text-start', empty ? 'bg-sheet-card/60' : 'bg-sheet-card shadow-sheet-card active:scale-[0.98]', score && 'ring-2 ring-good-strong/50')
  if (empty) return <div aria-disabled className={row}>{inner}</div>
  if (to && !locked)
    return (
      <Link to={to} className={row}>
        {inner}
      </Link>
    )
  return (
    <button type="button" onClick={onClick} className={row}>
      {inner}
    </button>
  )
}
