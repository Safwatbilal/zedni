import { useContext, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { ownSource, realWhy } from '../../why'
import { createPortal } from 'react-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useDismissKeyboard } from '@/hooks/use-dismiss-keyboard'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import type { Explain } from '../../types'
import { RulesContext } from '../rules-context'
import MathText from '../MathText'
import ExplainView, { framesOf } from './ExplainView'

// لوحة الشرح: الرسمة التفاعلية إطار ورا إطار (بـ «التالي»)، وبالآخر الخلاصة + «تعلّم» من الكتاب.
// شكلها درج عادي متل تطبيق الطالب: لوحة بيضا لازقة بأسفل الشاشة، بمقبض بينسحب لتحت ليسكّر.
export default function ExplainSheet({
  explain,
  why,
  answer,
  lost = 0,
  page,
  onClose,
  inline = false,
}: {
  /** جوّا الصفحة: بينفتح تحت السطر بدل الدرج، وكل شي بيضل قدّام عينو (الإجابة الصح مكتوبة أصلاً بالسطر) */
  inline?: boolean
  explain?: Explain
  why?: string
  /** الإجابة الصح: بأول اللوحة */
  answer?: ReactNode
  /** الدرجات اللي راحت على هالبند */
  lost?: number
  page?: number
  onClose: () => void
}) {
  const t = useT()
  // As a drawer over the answer box: close the keyboard so the drawer isn't hidden behind it
  useDismissKeyboard(!inline)
  // حالياً بلا أرقام صفحات: «السبب» اللي هو بس مرجع صفحة ما بيطلع
  // the why names its own source (another book, an exam text): no «من الكتاب · ص N» badge
  if (ownSource(why)) page = undefined
  why = realWhy(why)
  const rules = useContext(RulesContext)
  const total = explain ? framesOf(explain) : 1
  const [f, setF] = useState(0)
  const [showRules, setShowRules] = useState(false)
  const end = f >= total - 1

  // سحب المقبض لتحت: أكتر من 110px بيسكّر، أقل بيرجع لمكانه
  const [drag, setDrag] = useState(0)
  const [dragging, setDragging] = useState(false)
  const start = useRef<number | null>(null)
  const down = (e: PointerEvent) => {
    start.current = e.clientY
    setDragging(true)
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const move = (e: PointerEvent) => start.current !== null && setDrag(Math.max(0, e.clientY - start.current))
  const up = () => {
    start.current = null
    setDragging(false)
    if (drag > 110) onClose()
    else setDrag(0)
  }

  // «من الكتاب» بس إذا في نص فعلاً (دروس الفيزياء والكيمياء والديانة لسا بلا نص القاعدة: كان الزر يفتح فاضي)
  const hasRules = !!rules && rules.lines.length > 0

  // جوّا الصفحة: الشرح كلّو دفعة وحدة (آخر إطار فيه كل شي)، بلا خطوات ولا «راجع الكتاب»، وخطّو أصغر شوي من الحل
  if (inline) {
    // No explanation: nothing to open (a page number alone is not an explanation)
    if (!explain && !why) return null
    return (
      <div className="mt-2 animate-[pop_0.2s_ease-out] rounded-2xl border border-ink/12 bg-ink/[0.025] p-3 text-ink">
        {explain && (
          <div className="[zoom:0.82]">
            <ExplainView e={explain} f={total - 1} />
          </div>
        )}
        {why && (
          <div className={cn('text-[13px] leading-[1.85] font-bold text-ink-2', explain && 'mt-2.5')}>
            <p className="mb-0.5 text-[11.5px] font-black text-primary">{t('lesson.whyTitle')}</p>
            {why.split('\n').map((l, i) => <MathText key={i} text={l} className="block" />)}
          </div>
        )}
        {/* Where it is in the book (theory subjects: the explanation is the book's text, so its page goes with it) */}
        {page !== undefined && (
          <span className={cn('inline-flex h-7 items-center gap-1.5 rounded-full bg-sheet-card px-2.5 text-[12px] font-bold text-ink-2', (explain || why) && 'mt-2')}>
            <IconRenderer name="textbook_outlined" width={14} height={14} />
            {t('lesson.fromBook', { page })}
          </span>
        )}
        {/* بلا «فهمت»: بينفتح وبيتسكّر من نفس زر «الشرح» */}
      </div>
    )
  }

  // portal عالـ body: اللوحة برّا ورقة الامتحان (exam-paper) فبتاخد ألوان التطبيق مش ألوان الورقة
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end sheet-wrap" role="dialog" aria-modal="true" aria-label={t('lesson.explainTitle')}>
      <button
        type="button"
        aria-label={t('home.close')}
        onClick={onClose}
        className="absolute inset-0 animate-[fade-in_0.3s_ease-out] sheet-backdrop"
      />
      <div
        className={cn(
          'relative flex h-[88dvh] w-full sheet-panel flex-col overflow-hidden rounded-t-3xl bg-background pb-[env(safe-area-inset-bottom)] text-ink',
          'animate-[sheet-up_0.45s_cubic-bezier(0.22,1,0.36,1)]',
          !dragging && 'transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
        )}
        style={{ transform: drag ? `translateY(${drag}px)` : undefined }}
      >
        {/* الرأس: مقبض السحب، و«الشرح» بالنص وزر الإغلاق عالطرف (متل هيدر الصفحات)، وتحته نقاط الإطارات */}
        <div onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} className="shrink-0 cursor-grab touch-none border-b border-border active:cursor-grabbing">
          <div className="flex justify-center pt-2.5">
            <span className="h-1.5 w-10 rounded-full bg-ink/20" />
          </div>
          <div className="flex items-center gap-2 px-4 pt-1.5 pb-2.5">
            <button
              type="button"
              aria-label={t('home.close')}
              onPointerDown={(e) => e.stopPropagation()}
              onClick={onClose}
              className="grid size-10 shrink-0 place-items-center rounded-full border border-border bg-card text-ink-2 active:scale-95"
            >
              <IconRenderer name="close_outlined" width={18} height={18} />
            </button>
            <p className="flex-1 text-center text-[17px] font-black">{t('lesson.explainTitle')}</p>
            <span className="w-10 shrink-0" />
          </div>
          {total > 1 && (
            <div className="flex justify-center pb-3" dir="ltr">
              <div className="flex items-center gap-1.5">
                {Array.from({ length: total }, (_, i) => (
                  <span key={i} className={cn('h-1.5 rounded-full transition-all duration-300', i <= f ? 'w-5 bg-primary' : 'w-1.5 bg-ink/15')} />
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex-1 overflow-y-auto px-4 pt-4 pb-4">
          {/* الإجابة الصح */}
          {answer && (
            <div className="mb-4 flex items-center gap-3 rounded-2xl border border-good/25 bg-good-soft/50 p-3.5">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-good-strong text-white">
                <IconRenderer name="tick_outlined" width={18} height={18} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-ink-3">{t('lesson.answerIs')}</p>
                <div className="mt-0.5 text-[16px] font-black text-good">{answer}</div>
              </div>
              {lost > 0 && <span className="shrink-0 rounded-full bg-bad-soft px-2.5 py-1 text-xs font-black text-bad">{t('lesson.lostMarks', { n: lost })}</span>}
            </div>
          )}

          {explain && <ExplainView e={explain} f={f} />}

          {/* السبب */}
          {end && why && (
            <div className="mt-4 animate-[pop_0.25s_ease-out] rounded-2xl border border-border bg-card p-4">
              <p className="mb-1 text-xs font-black text-primary">{t('lesson.whyTitle')}</p>
              <div className="text-[15px] leading-[1.9] font-bold">
                {/* كل سطر لحالو (الإنكليزي: «المعنى: …» بسطر تحت السبب) */}
                {why.split('\n').map((l, i) => <MathText key={i} text={l} className="block" />)}
              </div>
            </div>
          )}

          {/* the book: page badge (where the answer comes from), and «من الكتاب» button that opens the rule */}
          {end && (page !== undefined || hasRules) && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {page !== undefined && (
                <span className="flex h-9 items-center gap-1.5 rounded-full bg-sheet-card px-3 text-[13px] font-bold text-ink-2">
                  <IconRenderer name="textbook_outlined" width={15} height={15} />
                  {t('lesson.fromBook', { page })}
                </span>
              )}
              {hasRules && (
                <button
                  type="button"
                  onClick={() => setShowRules((x) => !x)}
                  aria-expanded={showRules}
                  className="flex h-9 items-center gap-1 rounded-full border border-border bg-background ps-3.5 pe-2.5 text-[13px] font-bold transition-colors active:bg-muted"
                >
                  {/* حالياً بلا أرقام صفحات: {t('lesson.fromBook', { page: rules!.page })} */}
                  {t('lesson.fromBookShort')}
                  <IconRenderer name="caret_down_outlined" className={cn('size-4 text-muted-foreground transition-transform duration-300', showRules && 'rotate-180')} />
                </button>
              )}
            </div>
          )}
          {end && hasRules && showRules && (
            <div className="mt-2 animate-[pop_0.2s_ease-out] rounded-2xl border border-border bg-card p-3.5 text-[14px] leading-[1.9] text-ink-2">
              {rules!.lines.map((l) => (
                <MathText key={l} text={l} className="block" />
              ))}
            </div>
          )}
        </div>

        <div className="shrink-0 border-t border-border px-4 pt-3 pb-4">
          <button
            type="button"
            onClick={end ? onClose : () => setF((x) => x + 1)}
            className="h-12 w-full rounded-2xl bg-primary text-base font-black text-primary-foreground active:scale-[0.98]"
          >
            {t(end ? 'lesson.gotIt' : 'lesson.next')}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  )
}
