import type { ReactNode } from 'react'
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
  noMarks,
  sub,
  mastered,
}: {
  /** «متقن 18 من 25»: questions of this section the student mastered (shown once there is at least one) */
  mastered?: { n: number; of: number }
  /** جزء تحت عنوان سؤالو (QuestionGroups): بلا الرقم الكبير، وفوقه «أولاً» بدل اسم السؤال كامل */
  sub?: { label?: string }
  /** مادة بلا درجات (الفيزياء والكيمياء): النتيجة «3 من 5 صحيحة» */
  noMarks?: boolean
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
      {!sub && <span
        className={cn(
          'relative grid size-13 shrink-0 place-items-center rounded-2xl text-[24px] font-black tabular-nums',
          empty ? 'bg-locked text-ink-3' : score ? 'bg-good-soft text-good' : 'bg-soft text-primary ring-1 ring-soft-edge',
        )}
      >
        {q.qn ?? q.n}
        {score && (
          <span className="absolute -end-1 -top-1 grid size-5 place-items-center rounded-full bg-[#3f9a30] text-white ring-2 ring-surface">
            <IconRenderer name="tick_outlined" width={12} height={12} />
          </span>
        )}
      </span>}
      <span className="min-w-0 flex-1 leading-tight">
        {(!sub || sub.label) && (
          <span className={cn('flex items-center gap-1 text-xs font-black', empty ? 'text-ink-3' : 'text-primary')}>
            {sub?.label ?? label ?? q.label ?? t('sciExam.qN', { ord: ORDINAL[(q.qn ?? q.n) - 1] })}
            {sub && score && <IconRenderer name="tick_outlined" width={13} height={13} className="text-good" />}
          </span>
        )}
        <span className={cn('mt-0.5 block text-[15px] leading-snug font-black', empty && 'text-ink-3')}>{q.title}</span>
        <span className="mt-2 flex flex-wrap items-center gap-1.5">
          {q.marks > 0 && <span className="rounded-full bg-surface px-2 py-0.5 text-[11px] font-bold text-ink-2 ring-1 ring-rule">{t('sciExam.examMarks', { n: q.marks })}</span>}
          <span className="rounded-full bg-surface px-2 py-0.5 text-[11px] font-bold text-ink-2 ring-1 ring-rule">{t('sciExam.items', { n: count })}</span>
          {score && <span className="rounded-full bg-good-soft px-2 py-0.5 text-[11px] font-black text-good">{t(noMarks ? 'lesson.rightShort' : 'lesson.scoreShort', score)}</span>}
          {!!mastered?.n && <span className="rounded-full bg-good-soft px-2 py-0.5 text-[11px] font-black text-good">{t('lesson.masteredOf', mastered)}</span>}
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
  const row = cn('flex w-full items-center gap-3 rounded-2xl p-3.5 text-start', empty ? 'bg-sheet-card/60' : 'bg-card shadow-sheet-card active:scale-[0.98]', score && 'ring-2 ring-good-strong/50')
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

/** اسم سؤال الورقة وجزؤه: «السؤال الأول – أولاً» ← «السؤال الأول» + «أولاً». بلا جزء (الفيزياء) = الاسم كامل */
function headOf(q: PaperQuestion, qN: (q: PaperQuestion) => string) {
  const label = q.label ?? qN(q)
  const m = label.match(/^(.*\S)\s+[–—-]\s+(أولاً|ثانياً|ثالثاً|رابعاً|خامساً|\d+)$/)
  return m ? { head: m[1], sub: m[2] } : { head: label, sub: undefined }
}

/**
 * أسئلة الورقة مجمّعة: الأجزاء ورا بعض من نفس السؤال («السؤال الأول – أولاً/ثانياً/ثالثاً») بتنكتب تحت عنوان واحد
 * «السؤال الأول»، ومزاحة لجوّا. السؤال اللي إلو جزء واحد بيضل بطاقة عادية.
 */
export function QuestionGroups<T>({ rows, question, render }: { rows: T[]; question: (r: T) => PaperQuestion; render: (r: T, sub?: { label?: string }) => ReactNode }) {
  const t = useT()
  const qN = (q: PaperQuestion) => t('sciExam.qN', { ord: ORDINAL[(q.qn ?? q.n) - 1] })
  const groups: { head: string; num: number; rows: { r: T; sub?: string }[] }[] = []
  for (const r of rows) {
    const q = question(r)
    const { head, sub } = headOf(q, qN)
    const last = groups[groups.length - 1]
    if (last && last.head === head) last.rows.push({ r, sub })
    else groups.push({ head, num: q.qn ?? q.n, rows: [{ r, sub }] })
  }
  return (
    <ol className="flex flex-col gap-3 px-4 pt-3">
      {groups.map((g, gi) =>
        g.rows.length === 1 ? (
          <li key={gi}>{render(g.rows[0].r)}</li>
        ) : (
          <li key={gi} className="pt-1">
            <p className="flex items-center gap-2 text-[15px] font-black">
              <span className="grid size-8 place-items-center rounded-xl bg-soft text-[15px] text-primary ring-1 ring-soft-edge tabular-nums">{g.num}</span>
              {g.head}
            </p>
            <ol className="ms-4 mt-2 flex flex-col gap-2.5 border-s-2 border-soft-edge ps-3">
              {g.rows.map(({ r, sub }, ri) => (
                <li key={ri}>{render(r, { label: sub })}</li>
              ))}
            </ol>
          </li>
        ),
      )}
    </ol>
  )
}
