import { useContext, type ReactNode } from 'react'
import { ownSource, realWhy } from '../why'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { type CellResult, type Status } from '../grade'
import { imgSrc, statusClass } from './sci-style'
import type { Img, Item, Point } from '../types'
import { VoiceDock } from './AnswerInput'
import type { Voice } from './voice'
import Feedback from './Feedback'
import MathText from './MathText'
import { AnswerContext, DockSlotContext, InlineContext, MarksContext } from './rules-context'
import { ItemShell, RevealButton } from './shared'

// قطع مشتركة لأسئلة العلوم: الإرسال، الألوان بعد التصحيح (أخضر صح، أحمر غلط، رمادي ما انجاوب)،
// كرت «الإجابة الصحيحة»، الصورة، وخانات مرقّمة بيعبّيها زر الصوت تحت.

/** رقم الخانة بدائرة */
export function NumBadge({ n, status = 'idle', className }: { n: number; status?: Status | 'idle'; className?: string }) {
  return (
    <span
      className={cn(
        'grid size-7 shrink-0 place-items-center rounded-full text-[14px] font-black tabular-nums',
        status === 'idle' ? 'bg-primary text-primary-foreground' : status === 'ok' ? 'bg-[#3f9a30] text-white' : status === 'wrong' ? 'bg-[#b8361d] text-white' : 'bg-ink/25 text-white',
        className,
      )}
    >
      {n}
    </span>
  )
}

/** صورة من الكتاب بنسبتها، و children فوقها (مستطيلات المسمّيات) */
export function SciImage({ img, children, className }: { img: Img; children?: ReactNode; className?: string }) {
  // بالورقة: الرسمة ما بتطوّل أكتر من ~40% من الشاشة (بتصغر بنفس النسبة، والخانات عليها معها)
  const inline = useContext(InlineContext)
  const maxWidth = inline ? `min(${img.w}px, calc(40dvh * ${img.w / img.h}))` : img.w
  return (
    <div className={cn('relative mx-auto w-full overflow-hidden rounded-2xl bg-surface ring-1 ring-rule', className)} style={{ aspectRatio: `${img.w} / ${img.h}`, maxWidth }} dir="ltr">
      <img src={imgSrc(img)} alt="" className="absolute inset-0 size-full object-contain" draggable={false} />
      {children}
    </div>
  )
}

/** نص السؤال متل باقي الأنواع: كل \n سطر */
export function QText({ text, className }: { text: string; className?: string }) {
  if (useContext(InlineContext)) return null
  return (
    <h2 className={cn('mb-4 text-[17px] leading-[1.9] font-bold', className)}>
      {text.split('\n').map((line, i) => (
        <MathText key={i} text={line} className="block" />
      ))}
    </h2>
  )
}

/** Where the correct answer comes from: the textbook page, so the student can check it in the book */
export function BookSource({ page, why, className }: { page?: number; why?: string; className?: string }) {
  const t = useT()
  if (!page || ownSource(why)) return null
  return (
    <p className={cn('flex items-center gap-1.5 text-[13px] font-bold text-ink-3', className)}>
      <IconRenderer name="textbook_outlined" width={15} height={15} className="shrink-0" />
      {t('lesson.fromBook', { page })}
    </p>
  )
}

/** «الإجابة الصحيحة»: بنود الجواب الرسمي (مرقّمة)، والخلاصة why، ودرجة الطالب */
export function CorrectCard({ lines, why: rawWhy, score, max, okAt, numbered = true, page }: { lines: string[]; why?: string; score?: number; max?: number; okAt?: boolean[]; numbered?: boolean; page?: number }) {
  const t = useT()
  const marks = useContext(MarksContext)
  const why = realWhy(rawWhy)
  return (
    <div className="mt-5 animate-[pop_0.25s_ease-out] rounded-2xl bg-card p-4 shadow-sheet-card">
      <div className="mb-2 flex items-center gap-2">
        <IconRenderer name="textbook_outlined" width={18} height={18} className="text-primary" />
        <p className="text-[15px] font-black text-primary">{t('answer.correct')}</p>
        {marks && max !== undefined && score !== undefined && (
          <span className={cn('ms-auto rounded-full px-2.5 py-0.5 text-xs font-black text-white', score >= max ? 'bg-[#3f9a30]' : score > 0 ? 'bg-[#c9851a]' : 'bg-[#b8361d]')}>
            {t('answer.score', { score, max })}
          </span>
        )}
      </div>
      <ol className="flex flex-col gap-1.5">
        {lines.map((l, i) => (
          <li key={i} className="flex items-start gap-2 text-[16px] leading-[1.8] font-bold">
            {numbered && <span className="mt-1 min-w-5 text-center text-[13px] font-black text-ink-3 tabular-nums">{i + 1}</span>}
            <MathText text={l} className="flex-1" />
            {okAt?.[i] && <IconRenderer name="tick_outlined" width={18} height={18} className="mt-1.5 shrink-0 text-good-strong" />}
          </li>
        ))}
      </ol>
      {why && <p className="mt-3 border-t border-rule pt-3 text-[15px] leading-[1.9] text-ink-2"><MathText text={why} /></p>}
      <BookSource page={page} why={rawWhy} className="mt-3" />
    </div>
  )
}

/** خلاصة الكتاب (why) بعد التصحيح، للأسئلة اللي جوابها الصح ظاهر بالخانات نفسها */
export function WhyCard({ why: raw, page }: { why?: string; page?: number }) {
  const t = useT()
  const why = realWhy(raw)
  if (!why) return <BookSource page={page} why={raw} className="mt-4" />
  return (
    <div className="mt-5 animate-[pop_0.25s_ease-out] rounded-2xl bg-card p-4 shadow-sheet-card">
      <p className="mb-1.5 flex items-center gap-2 text-[15px] font-black text-primary">
        <IconRenderer name="magic_outlined" width={18} height={18} />
        {t('lesson.explainTitle')}
      </p>
      <p className="text-[15px] leading-[1.9] text-ink-2">
        <MathText text={why} />
      </p>
      <BookSource page={page} why={raw} className="mt-3" />
    </div>
  )
}

export type Graded = { score: number; revealed: boolean }

/**
 * إطار أسئلة العلوم: قبل الإرسال «تحقّق» + «لا أعرف»، وبعده النتيجة (Feedback) بالدرجة الجزئية.
 * الدرجة بتنسجّل بنفس طريق الرياضيات (AnswerContext)، و onDone(perfect) للأخطاء والتقدّم.
 */
export function SciShell({
  item,
  max,
  graded,
  canSend,
  onSend,
  onReveal,
  answer,
  onDone,
  voice,
  children,
}: {
  item: Item
  max: number
  graded: Graded | null
  canSend: boolean
  onSend: () => void
  onReveal: () => void
  /** الإجابة الصحيحة للوحة الشرح */
  answer: ReactNode
  onDone: (perfect: boolean) => void
  /** وين بيروح الصوت (زر التسجيل بالشريط تحت) */
  voice?: Voice
  children: ReactNode
}) {
  const t = useT()
  const exam = useContext(AnswerContext).exam
  const inline = useContext(InlineContext)
  const docked = !!useContext(DockSlotContext)
  const ok = !!graded && graded.score >= max
  return (
    <ItemShell
      bottom={
        graded ? (
          <Feedback ok={ok} page={item.page} mark={max} gained={graded.score} why={item.why} explain={item.explain} answer={answer} revealed={graded.revealed} showAnswer={!inline} onNext={() => onDone(ok)} />
        ) : undefined
      }
      dock={
        graded ? undefined : (
          <VoiceDock
            voice={voice}
            actions={(stop) => (
              <>
                {!exam && inline && <RevealButton onClick={() => (stop(), onReveal())} />}
                {!exam && !inline && (
                  <button
                    type="button"
                    onClick={() => (stop(), onReveal())}
                    className="flex h-12 shrink-0 items-center justify-center gap-1.5 rounded-2xl bg-sheet-card px-4 text-[15px] font-bold text-primary active:scale-[0.98]"
                  >
                    <IconRenderer name="magic_outlined" width={19} height={19} />
                    {t('lesson.showWhy')}
                  </button>
                )}
                {docked ? (
                  // بالشريط تحت: «تحقّق» = أيقونة إرسال
                  <button
                    type="button"
                    disabled={!canSend}
                    onClick={() => (stop(), onSend())}
                    aria-label={t('answer.check')}
                    className="grid size-10 place-items-center rounded-full bg-primary text-primary-foreground active:scale-95 disabled:opacity-40"
                  >
                    <IconRenderer name="send_filled" width={18} height={18} className="rtl:-scale-x-100" />
                  </button>
                ) : (
                <button
                  type="button"
                  disabled={!canSend}
                  onClick={() => (stop(), onSend())}
                  className="h-12 flex-1 rounded-2xl bg-primary text-[16px] font-black text-primary-foreground shadow-[0_3px_0_#b8361d] active:translate-y-0.5 active:shadow-none disabled:opacity-40 disabled:shadow-none"
                >
                  {t('answer.check')}
                </button>
                )}
              </>
            )}
          />
        )
      }
    >
      {children}
    </ItemShell>
  )
}

/** خانات مرقّمة (رسمة/مخطط): كل خانة كتابة، وبعد التصحيح لونها وشو قال والجواب الصح */
export function CellList({
  cells,
  setCells,
  results,
  answers,
  onFocus,
  active,
}: {
  cells: string[]
  setCells: (c: string[]) => void
  results: CellResult[] | null
  answers: Point[]
  onFocus?: (i: number) => void
  active?: number | null
}) {
  const t = useT()
  // بالورقة: كل الخانات ببوكس واحد، كل خانة سطر واحد (رقم + كتابة بالأزرق)
  if (useContext(InlineContext))
    return (
      // عمودين كرمال الخانات ما تطوّل تحت الرسمة (الخانة الأخيرة لحالها بتاخد العرض كلّو)
      <ol className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-rule bg-rule [&>li:last-child:nth-child(odd)]:col-span-2">
        {cells.map((c, i) => {
          const r = results?.[i]
          return (
            <li
              key={i}
              className={cn(
                'flex min-w-0 items-center gap-1.5 bg-surface px-2 py-1',
                r?.status === 'ok' && 'bg-good-soft',
                r?.status === 'wrong' && 'bg-bad-soft',
                r?.status === 'missing' && 'bg-muted',
                !r && active === i && 'bg-soft',
              )}
            >
              <NumBadge n={i + 1} status={r?.status ?? 'idle'} />
              {r ? (
                <div className="min-w-0 flex-1 py-1 text-[14.5px] leading-[1.7] font-bold">
                  {/* ما جاوب (أو «أظهر الحل»): الجواب الصح بالرمادي بس، بلا «لم تُجب» */}
                  {r.status === 'missing' ? (
                    <span className="text-ink-3">
                      <MathText text={answers[i].text} />
                    </span>
                  ) : (
                    <>
                      <span className={cn('text-[var(--pen,#1d4ed8)]', r.status === 'wrong' && 'line-through decoration-2')}>{r.said}</span>
                      {r.status !== 'ok' && (
                        <span className="ms-2 text-good">
                          <MathText text={answers[i].text} />
                        </span>
                      )}
                    </>
                  )}
                </div>
              ) : (
                <input
                  value={c}
                  onFocus={() => onFocus?.(i)}
                  onChange={(e) => setCells(cells.map((x, j) => (j === i ? e.target.value : x)))}
                  placeholder={t('answer.placeholderCell')}
                  className="h-9 min-w-0 flex-1 bg-transparent px-1 text-[14.5px] font-bold text-[var(--pen,#1d4ed8)] outline-none placeholder:font-normal placeholder:text-ink-3/60"
                />
              )}
            </li>
          )
        })}
      </ol>
    )
  return (
    <ol className="flex flex-col gap-2">
      {cells.map((c, i) => {
        const r = results?.[i]
        return (
          <li key={i} className={cn('flex items-start gap-2 rounded-2xl border-2 p-2', statusClass(r?.status ?? 'idle'), !r && active === i && 'border-primary ring-4 ring-soft-edge')}>
            <NumBadge n={i + 1} status={r?.status ?? 'idle'} className="mt-1.5" />
            {r ? (
              <div className="min-w-0 flex-1 py-1 text-[16px] leading-[1.7] font-bold">
                {r.status === 'missing' ? <span>{t('answer.empty')}</span> : <span className={cn(r.status === 'wrong' && 'line-through decoration-2')}>{r.said}</span>}
                {r.status !== 'ok' && (
                  <span className="mt-0.5 block text-good">
                    <MathText text={answers[i].text} />
                  </span>
                )}
              </div>
            ) : (
              <input
                value={c}
                onFocus={() => onFocus?.(i)}
                onChange={(e) => setCells(cells.map((x, j) => (j === i ? e.target.value : x)))}
                placeholder={t('answer.placeholderCell')}
                className="h-10 min-w-0 flex-1 bg-transparent px-1 text-[17px] font-bold outline-none placeholder:font-normal placeholder:text-ink-3/60"
              />
            )}
          </li>
        )
      })}
    </ol>
  )
}
