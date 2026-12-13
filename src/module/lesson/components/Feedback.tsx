import { useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import { playSound } from '@/lib/sound'
import { cn } from '@/lib/utils'
import type { Explain } from '../types'
import ExplainSheet from './explain/ExplainSheet'
import { AnswerContext } from './rules-context'

const AUTO_NEXT_MS = 750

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
  onNext,
}: {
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
  const [open, setOpen] = useState(revealed)

  // الصح بيكمّل لحاله (المرجع كرمال ما يتصفّر المؤقت مع كل رندر)
  const nextRef = useRef(onNext)
  useEffect(() => {
    nextRef.current = onNext
  })
  // صوت الإجابة مرة وحدة لما تطلع النتيجة (المرجع بيمنع التكرار بـ StrictMode)
  const played = useRef(false)
  const { record, scoring, exam } = useContext(AnswerContext)
  useEffect(() => {
    if (played.current) return
    played.current = true
    if (!revealed) playSound(ok ? 'success' : 'error')
    record(ok, mark, ok ? mark : gained)
  }, [ok, mark, gained, record])
  useEffect(() => {
    if (!ok) return
    const id = setTimeout(() => nextRef.current(), AUTO_NEXT_MS)
    return () => clearTimeout(id)
  }, [ok])

  // الصح والغلط بنفس الارتفاع: سطر واحد. الغلط = زرّين بس، والإجابة الصح بأول الشرح
  return (
    <div className={cn('rounded-t-3xl px-5 pt-4 pb-[calc(env(safe-area-inset-bottom)+16px)]', ok ? 'bg-good-soft' : 'bg-bad-soft')}>
      {ok ? (
        <div className="flex h-12 items-center gap-2 text-good">
          <IconRenderer name="tick_outlined" width={26} height={26} className="shrink-0" />
          <p className="text-lg font-black">{t('lesson.right')}</p>
          {scoring && mark > 0 && (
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
              lost={scoring && mark > 0 ? mark - gained : 0}
              page={page}
              onClose={() => setOpen(false)}
            />
          )}
        </>
      )}
    </div>
  )
}
