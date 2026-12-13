import { useGoBack } from '@/hooks/use-go-back'
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import { itemMarks, type Item } from '../types'
import { AnswerContext, MarksContext, PaperContext } from './rules-context'
import CompleteItem from './CompleteItem'
import ExerciseItem from './ExerciseItem'
import McqItem from './McqItem'
import IntervalItem from './IntervalItem'
import PickItem from './PickItem'
import TreeItem from './TreeItem'
import PlotItem from './PlotItem'
import TfItem from './TfItem'
import CaseItem from './CaseItem'
import CompareItem from './CompareItem'
import LabelItem from './LabelItem'
import MapItem from './MapItem'
import OrderItem from './OrderItem'
import RecallItem from './RecallItem'
import ReciteItem from './ReciteItem'

/** البند حسب شكله بالورقة */
export default function ItemView({ item, onDone, onProgress }: { item: Item; onDone: (perfect: boolean) => void; onProgress: (p: number) => void }) {
  switch (item.kind) {
    case 'mcq':
      return <McqItem item={item} onDone={onDone} />
    case 'tf':
      return <TfItem item={item} onDone={onDone} />
    case 'complete':
      return <CompleteItem item={item} onDone={onDone} onProgress={onProgress} />
    case 'exercise':
      return <ExerciseItem item={item} onDone={onDone} onProgress={onProgress} />
    case 'plot':
      return <PlotItem item={item} onDone={onDone} onProgress={onProgress} />
    case 'pick':
      return <PickItem item={item} onDone={onDone} onProgress={onProgress} />
    case 'interval':
      return <IntervalItem item={item} onDone={onDone} onProgress={onProgress} />
    case 'tree':
      return <TreeItem item={item} onDone={onDone} onProgress={onProgress} />
    // العلوم: بتنجاوب بالكتابة أو بالصوت، وبتتصحّح بند بند (module/lesson/grade.ts)
    case 'recall':
      return <RecallItem item={item} onDone={onDone} />
    case 'label':
      return <LabelItem item={item} onDone={onDone} />
    case 'compare':
      return <CompareItem item={item} onDone={onDone} />
    case 'order':
      return <OrderItem item={item} onDone={onDone} />
    case 'map':
      return <MapItem item={item} onDone={onDone} />
    case 'case':
      return <CaseItem item={item} onDone={onDone} />
    // التربية الدينية: تسميع الآيات والحديث من الحفظ
    case 'recite':
      return <ReciteItem item={item} onDone={onDone} />
  }
}

// رأس شاشة الحل = رأس السؤال نفسه: PaperFrame بيحط عنوان السؤال ومعلوماته جوّا هيدر RunShell (portal)،
// وجنبه زر الإغلاق وعدد الصح والغلط. التقدّم خط رفيع تحت الهيدر.
const ShellSlot = createContext<{ slot: HTMLElement | null; titleSlot: HTMLElement | null; framed: (d: number) => void }>({ slot: null, titleSlot: null, framed: () => {} })

/** شاشة الحل الكاملة: هيدر (إغلاق + السؤال + صح/غلط) وتحته خط التقدّم، وتحتها المحتوى */
export function RunShell({ progress, count, closeTo, onClose, aside, tally: given, noTally, children }: { /** بلاه ما في خط تقدّم (شاشة الاختيار أو الشرح قبل البدء) */ progress?: number; count?: string; closeTo: string; onClose?: () => void; /** جنب العدّاد (متل المؤقت) */ aside?: ReactNode; /** عدد الصح والغلط من برّا (الورقة: بالأسئلة مش بالخطوات) */ tally?: { right: number; wrong: number }; /** بلا عدّاد صح/غلط (حل سؤال فوق الورقة) */ noTally?: boolean; children: ReactNode }) {
  const t = useT()
  const goBack = useGoBack()
  const parent = useContext(AnswerContext)
  const [slot, setSlot] = useState<HTMLElement | null>(null)
  const [titleSlot, setTitleSlot] = useState<HTMLElement | null>(null)
  const [frames, setFrames] = useState(0)
  // عدد الصح والغلط: كل جواب بيمرق من هون لـ record تبع الصفحة
  const [tally, setTally] = useState({ right: 0, wrong: 0 })
  const ctx = useMemo(
    () => ({
      ...parent,
      record: (ok: boolean, mark: number, gained?: number) => {
        parent.record(ok, mark, gained)
        setTally((x) => (ok ? { ...x, right: x.right + 1 } : { ...x, wrong: x.wrong + 1 }))
      },
    }),
    [parent],
  )
  const shell = useMemo(() => ({ slot, titleSlot, framed: (d: number) => setFrames((f) => f + d) }), [slot, titleSlot])
  // بالامتحان ما منبيّن صح وغلط
  const showTally = (frames > 0 || !!given) && !parent.exam && !noTally
  const shown = given ?? tally
  return (
    <div className="flex h-dvh flex-col bg-cream text-ink">
      <div className="shrink-0 border-b border-border">
        {/* فوق: كلشي (إغلاق، badges، الرقم، صح/غلط) — وتحت: عنوان السؤال كامل */}
        <div className="flex items-center gap-2 px-4 pt-[calc(env(safe-area-inset-top)+10px)] pb-2">
          <button
            type="button"
            aria-label={t('home.close')}
            onClick={() => (onClose ? onClose() : goBack(closeTo))}
            className="grid size-9 shrink-0 place-items-center rounded-full border border-border bg-card text-ink-2 active:scale-95"
          >
            <IconRenderer name="close_outlined" width={18} height={18} />
          </button>
          <div ref={setSlot} className="flex min-w-0 flex-1 items-center gap-1.5 overflow-hidden" />
          <div className="flex shrink-0 items-center gap-1.5">
            {aside}
            {count && <span className="rounded-full border border-border px-2 py-0.5 text-xs font-black text-ink-3 tabular-nums" dir="ltr">{count}</span>}
            {showTally && (
              <>
                <span className="flex items-center gap-0.5 rounded-full bg-good-soft px-2 py-0.5 text-xs font-black text-good tabular-nums">
                  <IconRenderer name="tick_outlined" width={13} height={13} />
                  {shown.right}
                </span>
                <span className="flex items-center gap-0.5 rounded-full bg-bad-soft px-2 py-0.5 text-xs font-black text-bad tabular-nums">
                  <IconRenderer name="close_outlined" width={13} height={13} />
                  {shown.wrong}
                </span>
              </>
            )}
          </div>
        </div>
        <div ref={setTitleSlot} className="empty:hidden px-4 pb-2.5" />
        {progress !== undefined && (
          <div className="h-[3px] bg-sheet-card">
            <div className="h-full bg-primary transition-[width] duration-500" style={{ width: `${Math.max(progress * 100, 2)}%` }} />
          </div>
        )}
      </div>
      <ShellSlot.Provider value={shell}>
        <AnswerContext.Provider value={ctx}>{children}</AnswerContext.Provider>
      </ShellSlot.Provider>
    </div>
  )
}

const BADGE = 'shrink-0 rounded-full border border-border px-2 py-0.5 text-[11px] font-bold text-ink-2 tabular-nums'

/**
 * شاشة الحل بشكل ورقة الامتحان (كل المواد): ورقة بيضا بحبر أسود والجواب بالبرتقالي (exam-paper بـ index.css).
 * رأس السؤال (العنوان، والمصدر، والدورة والصفحة والدرجة بـ badges) بيطلع بهيدر RunShell، والورقة بتبلّش بالسؤال على طول.
 */
export function PaperFrame({ title, page, meta, marks, item, children }: { title: string; page?: string; meta?: ReactNode; marks?: number; item?: Item; children: ReactNode }) {
  const t = useT()
  const showMarks = useContext(MarksContext)
  const { slot, titleSlot, framed } = useContext(ShellSlot)
  useEffect(() => {
    framed(1)
    return () => framed(-1)
  }, [framed])
  const m = marks ?? (item ? itemMarks(item) : undefined)
  // الأرقام بـ badges بالسطر الفوقاني، والعنوان كامل تحتها
  const badges = (
    <>
      {showMarks && !!m && <span className={BADGE}>{t('exam.marks', { n: m })}</span>}
      {item?.exam && <span className={BADGE}>{t('lesson.fromExam', { year: String(item.exam.year) })}</span>}
      {/* حالياً بلا أرقام صفحات: {page && <span className={BADGE}>{t('lesson.page', { page })}</span>} */}
    </>
  )
  const head = <p className="text-center text-[16px] leading-7 font-black">{title.replace(/\s*:\s*$/, '')}</p>
  return (
    // الورقة ملزوقة بالهيدر والأطراف (بلا حواف رمادية حواليها)
    <div className="flex min-h-0 flex-1 flex-col">
      {slot && createPortal(badges, slot)}
      {titleSlot && createPortal(head, titleSlot)}
      <div className="exam-paper flex min-h-0 flex-1 flex-col pt-3">
        {/* التعليمة (متل «اختر الإجابة الصحيحة في كلّ مما يأتي») أول سطر بالورقة، متل ما مطبوعة */}
        {meta && <div className="shrink-0 px-5 pb-1 text-[13px] font-bold text-ink-3 [&_p]:text-[13px] [&_p]:text-ink-3">{meta}</div>}
        <PaperContext.Provider value>{children}</PaperContext.Provider>
      </div>
    </div>
  )
}
