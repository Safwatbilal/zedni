import { useContext, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { IconRenderer } from '@/assets/icons/iconRenderer'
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
}: {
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

  return (
    <div className="fixed inset-0 z-50 flex items-end" role="dialog" aria-modal="true" aria-label={t('lesson.explainTitle')}>
      <button
        type="button"
        aria-label={t('home.close')}
        onClick={onClose}
        className="absolute inset-0 animate-[fade-in_0.3s_ease-out] bg-black/40"
      />
      <div
        className={cn(
          'relative flex h-[88dvh] w-full flex-col overflow-hidden rounded-t-3xl border-t border-rule bg-card pb-[env(safe-area-inset-bottom)] text-ink',
          'animate-[sheet-up_0.45s_cubic-bezier(0.22,1,0.36,1)]',
          !dragging && 'transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
        )}
        style={{ transform: drag ? `translateY(${drag}px)` : undefined }}
      >
        <div
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          className="shrink-0 cursor-grab touch-none active:cursor-grabbing"
        >
          <div className="flex justify-center py-2.5">
            <span className="h-1.5 w-10 rounded-full bg-ink/25" />
          </div>
          <div className="flex justify-center px-5 pb-3" dir="ltr">
            <div className="flex items-center gap-1.5">
              {Array.from({ length: total }, (_, i) => (
                <span key={i} className={cn('h-1.5 rounded-full transition-all duration-300', i <= f ? 'w-5 bg-primary' : 'w-1.5 bg-ink/15')} />
              ))}
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 pb-4">
          {answer && (
            <div className="mb-3 flex items-center gap-2 rounded-2xl bg-sheet-card px-4 py-3">
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-ink-3">{t('lesson.answerIs')}</p>
                <div className="mt-0.5 text-[16px] font-bold text-good">{answer}</div>
              </div>
              {lost > 0 && (
                <span className="shrink-0 rounded-full bg-bad-soft px-2.5 py-1 text-xs font-black text-bad">{t('lesson.lostMarks', { n: lost })}</span>
              )}
            </div>
          )}
          {explain && <ExplainView e={explain} f={f} />}

          {end && why && (
            <div className="mt-3 animate-[pop_0.25s_ease-out] rounded-2xl bg-sheet-card p-4 text-[16px] leading-[1.9] font-bold">
              <MathText text={why} />
            </div>
          )}

          {end && page !== undefined && <p className="mt-3 text-center text-xs text-ink-3">{t('lesson.seeBook', { page })}</p>}

          {end && rules && (
            <div className="mt-3">
              <button type="button" onClick={() => setShowRules((s) => !s)} className="flex items-center gap-1.5 text-sm font-bold text-primary">
                <IconRenderer name="textbook_outlined" width={16} height={16} />
                {t('lesson.fromBook', { page: rules.page })}
                <IconRenderer name={showRules ? 'chevron_up_outlined' : 'chevron_down_outlined'} width={14} height={14} />
              </button>
              {showRules && (
                <div className="mt-2 rounded-2xl bg-sheet-card p-3 text-[14px] leading-[1.9] text-ink-2">
                  {rules.lines.map((l) => (
                    <MathText key={l} text={l} className="block" />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2 px-4 pt-2 pb-4">
          <button
            type="button"
            onClick={end ? onClose : () => setF((x) => x + 1)}
            className="h-12 flex-1 rounded-2xl bg-primary text-base font-black text-white active:scale-[0.98]"
          >
            {t(end ? 'lesson.gotIt' : 'lesson.next')}
          </button>
          <button
            type="button"
            aria-label={t('home.close')}
            onClick={onClose}
            className="grid size-12 shrink-0 place-items-center rounded-2xl bg-sheet-card text-ink-2 active:scale-95"
          >
            <IconRenderer name="close_outlined" width={22} height={22} />
          </button>
        </div>
      </div>
    </div>
  )
}
