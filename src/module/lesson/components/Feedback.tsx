import { useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { realWhy } from '../why'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import { playSound } from '@/lib/sound'
import { cn } from '@/lib/utils'
import type { Explain } from '../types'
import ExplainSheet from './explain/ExplainSheet'
import { BookSource } from './SciParts'
import { AnswerContext, InlineContext, MarksContext } from './rules-context'

const AUTO_NEXT_MS = 750
const INLINE_WRONG_MS = 1600

/**
 * نتيجة الإجابة تحت الشاشة.
 * صح: أخضر وبيكمّل لحاله. غلط: الإجابة الصح + «أظهر الشرح» (شرح تفاعلي من الكتاب) + «التالي».
 */
export default function Feedback({
  ok,
  answer,
  why,
  explain,
  page,
  mark = 0,
  gained = 0,
  revealed = false,
  showAnswer = true,
  onNext,
}: {
  /** بالورقة: «الإجابة الصحيحة: …» بالسطر؟ (لا إذا البند نفسو بيبيّنها بمكانها، متل الخانات) */
  showAnswer?: boolean
  ok: boolean
  /** درجة هالبند/الخطوة: بتنضاف لو صح، وبتنخسر لو غلط */
  mark?: number
  /** الغلط الجزئي (علوم): الدرجات اللي أخدها من mark */
  gained?: number
  answer?: ReactNode
  why?: string
  explain?: Explain
  page: number
  /** كبس «لا أعرف»: الشرح بيفتح لحاله */
  revealed?: boolean
  onNext: () => void
}) {
  const t = useT()
  // في شرح أصلاً؟ (رسمات، تعاريف، علّل… كتير منها بلا شرح: ما منفتح لوحة فاضية)
  const hasExplain = !!explain || !!realWhy(why)
  const [open, setOpen] = useState(revealed && hasExplain)

  // الصح بيكمّل لحاله (المرجع كرمال ما يتصفّر المؤقت مع كل رندر)
  const nextRef = useRef(onNext)
  useEffect(() => {
    nextRef.current = onNext
  })
  // صوت الإجابة مرة وحدة لما تطلع النتيجة (المرجع بيمنع التكرار بـ StrictMode)
  const played = useRef(false)
  const { record, scoring, exam } = useContext(AnswerContext)
  const marks = useContext(MarksContext)
  const inline = useContext(InlineContext)
  useEffect(() => {
    if (played.current) return
    played.current = true
    if (!revealed) playSound(ok ? 'success' : 'error')
    record(ok, mark, ok ? mark : gained)
  }, [ok, mark, gained, record])
  useEffect(() => {
    // جوّا الورقة: الغلط كمان بيكمّل لحالو (بعد ما يلحق يشوف الصح)، إلا إذا فتح الشرح
    if ((!ok && !inline) || open) return
    const id = setTimeout(() => nextRef.current(), ok || exam ? AUTO_NEXT_MS : INLINE_WRONG_MS)
    return () => clearTimeout(id)
  }, [ok, inline, open])

  // جوّا الورقة: سطر صغير بدل الشريط (✓، أو ✗ والصح و«الشرح ▾»)، بلا «التالي»
  if (inline && exam) return null
  // «أظهر الحل»: الحل بيبيّن بمكانو بالبند، فما في داعي نعيدو بالسطر (ولا ✗، هو ما جاوب)
  if (inline && revealed && !hasExplain) return null
  if (inline)
    return (
      <div>
      <div className={cn('flex min-h-9 items-center gap-1.5 text-[13px] font-black', ok ? 'text-good' : 'text-bad')}>
        {!revealed && <IconRenderer name={ok ? 'tick_outlined' : 'close_outlined'} width={16} height={16} className="shrink-0" />}
        {ok ? (
          <span>{t('lesson.right')}</span>
        ) : (
          <>
            {!revealed && (
              <span className="min-w-0">{showAnswer ? <>{t('lesson.rightAnswer')} {answer}</> : t('lesson.sheetWrong')}</span>
            )}
            {!exam && hasExplain && (
              <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="ms-auto flex shrink-0 items-center gap-0.5 text-primary">
                {t('lesson.explainTitle')}
                <IconRenderer name="caret_down_outlined" className={cn('size-4 transition-transform', open && 'rotate-180')} />
              </button>
            )}
          </>
        )}
      </div>
        {/* where the correct answer comes from (the book page) */}
        {!ok && !revealed && showAnswer && <BookSource page={page} why={why} className="-mt-1 mb-1" />}
        {open && (
          <ExplainSheet
            explain={explain}
            why={why}
            answer={answer}
            lost={marks && scoring && mark > 0 ? mark - gained : 0}
            page={page}
            onClose={() => {
              setOpen(false)
              onNext()
            }}
            inline
          />
        )}
      </div>
    )

  // الصح والغلط بنفس الارتفاع: سطر واحد. الغلط = زرّين بس، والإجابة الصح بأول الشرح
  return (
    <div className={cn(inline ? 'rounded-3xl px-5 py-4' : 'rounded-t-3xl px-5 pt-4 pb-[calc(env(safe-area-inset-bottom)+16px)]', ok ? 'bg-good-soft' : 'bg-bad-soft')}>
      {ok ? (
        <div className="flex h-12 items-center gap-2 text-good">
          <IconRenderer name="tick_outlined" width={26} height={26} className="shrink-0" />
          <p className="text-lg font-black">{t('lesson.right')}</p>
          {marks && scoring && mark > 0 && (
            <span className="ms-auto rounded-full bg-[#3f9a30] px-3 py-1 text-sm font-black text-white">{t('lesson.gainedMarks', { n: mark })}</span>
          )}
        </div>
      ) : (
        <>
          <div className={cn('grid gap-2', exam ? 'grid-cols-1' : 'grid-cols-2')}>
            {!exam && <button
              type="button"
              onClick={() => setOpen(true)}
              className="flex h-12 items-center justify-center gap-1.5 rounded-2xl border-2 border-bad bg-surface/50 text-[16px] font-black text-bad"
            >
              <IconRenderer name="magic_outlined" width={20} height={20} />
              {t('lesson.showWhy')}
            </button>}
            <button
              type="button"
              onClick={onNext}
              className="h-12 rounded-2xl bg-[#b8361d] text-[16px] font-black text-white shadow-[0_3px_0_#8a2814] active:translate-y-0.5"
            >
              {t('lesson.next')}
            </button>
          </div>
          {open && (
            <ExplainSheet
              explain={explain}
              why={why}
              answer={answer}
              lost={marks && scoring && mark > 0 ? mark - gained : 0}
              page={page}
              onClose={() => setOpen(false)}
            />
          )}
        </>
      )}
    </div>
  )
}
