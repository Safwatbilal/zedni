import { ItemFigure } from './explain/Figure'
import { ItemGraph } from './explain/Graph'
import { useContext, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { normChars } from '../grade'
import { itemMarks, type Item } from '../types'
import { AnswerContext, DockSlotContext, HeadTextContext, InlineContext, MarksContext, PaperContext, RevealSlotContext } from './rules-context'
import { SciImage } from './SciParts'
import { ReactionSim } from './explain/ReactionSim'
import { LessonTextBox } from './LessonText'

const KIND_LABEL = {
  mcq: 'lesson.kindMcq',
  tf: 'lesson.kindTf',
  complete: 'lesson.kindComplete',
  exercise: 'lesson.kindExercise',
  plot: 'lesson.kindPlot',
  pick: 'lesson.kindPick',
  interval: 'lesson.kindInterval',
  tree: 'lesson.kindTree',
  recall: 'lesson.kindRecall',
  label: 'lesson.kindLabel',
  compare: 'lesson.kindCompare',
  order: 'lesson.kindOrder',
  map: 'lesson.kindMap',
  case: 'lesson.kindCase',
  recite: 'lesson.kindRecite',
} as const

/** رأس البند متل الورقة: نوع السؤال، درجته، ولو من دورة رسمية سنتها */
/** جوّا الورقة: نص السؤال مطبوع فوق متل ما هو، فالبند ما بيعيده (لا عنوانو ولا نصّو) */
export function Printed({ children }: { children: ReactNode }) {
  return useContext(InlineContext) ? null : <>{children}</>
}

export function ItemHead({ item }: { item: Item }) {
  return (
    <Printed>
      <ItemHeadInner item={item} />
    </Printed>
  )
}

function ItemHeadInner({ item }: { item: Item }) {
  const t = useT()
  const head = normChars(useContext(HeadTextContext))
  const marks = useContext(MarksContext)
  const paper = useContext(PaperContext)
  // التسميع: اسم الطلب متل الورقة (عدّد، علّل، اذكر وظيفة…)، إلا إذا السؤال نفسه بيبلّش فيه («عدّد أربعاً…»)
  let label: string = t(KIND_LABEL[item.kind])
  if (item.kind === 'recall') {
    const ask = t(`science.ask.${item.ask}`)
    const verb = normChars(ask).split(/\s+/)[0]
    if (!normChars(item.q).trim().startsWith(verb)) label = ask
  }
  // سطر القسم فوق بيقول نوع السؤال؟ ما منعيده (كان «اختر الإجابة الصحيحة» ينكتب 3 مرات)
  const repeated = !!head && head.includes(normChars(label).trim())
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2">
      <LessonTextBox item={item} />
      {/* بالورقة: نوع الطلب بحبر أسود، والدرجة والدورة مكتوبين فوق برأس السؤال */}
      {!repeated && <span className={cn('text-[15px] font-black', paper ? 'text-ink' : 'text-primary')}>{label}</span>}
      {marks && !paper && <span className="rounded-full border border-ink/15 px-2.5 py-0.5 text-xs font-bold text-ink-2">{t('lesson.marks', { n: itemMarks(item) })}</span>}
      {item.exam && !paper && (
        <span className="ms-auto flex items-center gap-1 rounded-full bg-soft ring-1 ring-soft-edge px-2.5 py-1 text-xs font-black text-primary">
          <IconRenderer name="certificate_outlined" width={14} height={14} />
          {t('lesson.fromExam', { year: String(item.exam.year) })}
        </span>
      )}
      {item.graph && <div className="basis-full pt-2"><ItemGraph graph={item.graph} /></div>}
      {item.figure && item.kind !== 'pick' && <div className="basis-full pt-2"><ItemFigure fig={item.figure} /></div>}
      {item.reaction && <div className="basis-full pt-2"><ReactionSim reaction={item.reaction} /></div>}
      {item.image && item.kind !== 'recall' && item.kind !== 'label' && item.kind !== 'case' && <div className="basis-full pt-2"><SciImage img={item.image} /></div>}
    </div>
  )
}

/** حروف الخيارات متل الورقة */
export const LETTERS = ['أ', 'ب', 'ج', 'د']
/** حروف ورقة الإنكليزي: a b c d */
export const LATIN_LETTERS = ['a', 'b', 'c', 'd']

/** نص إنكليزي (فيه حروف لاتينية وما فيه ولا حرف عربي): بينعرض من اليسار لليمين وخياراته a b c d */
export const isLatin = (s: string) => /[A-Za-z]/.test(s) && !/[\u0600-\u06FF]/.test(s)

/** إطار كل تمرين: المحتوى بيتمرّر، وتحت (لوحة الأرقام أو النتيجة) ثابت */
/** «لا أعرف الحل؟ أظهر الشرح»: دايماً تحت السؤال لحد ما يجاوب. بيحسب الخطوة غلط وبيفتح الشرح */
/** «أظهر الحل» بالورقة: أيقونة صغيرة بآخر سطر السؤال (إذا في مكان إلها)، وإلا زر صغير بمكانو */
export function RevealButton({ onClick, className }: { onClick: () => void; className?: string }) {
  const t = useT()
  const slot = useContext(RevealSlotContext)
  if (slot)
    return createPortal(
      <button
        type="button"
        onClick={onClick}
        aria-label={t('lesson.showSolution')}
        title={t('lesson.showSolution')}
        className="grid size-10 place-items-center rounded-full border border-rule bg-surface text-ink-2 active:bg-sheet-card"
      >
        <IconRenderer name="eye_visible_outlined" width={18} height={18} />
      </button>,
      slot,
    )
  return (
    <button type="button" onClick={onClick} className={cn('flex h-9 items-center gap-1.5 self-start rounded-full border border-rule px-3.5 text-[13px] font-bold text-ink-2 active:bg-sheet-card', className)}>
      <IconRenderer name="eye_visible_outlined" width={15} height={15} />
      {t('lesson.showSolution')}
    </button>
  )
}

export function ItemShell({
  children,
  bottom: under,
  dock,
  onReveal: reveal,
}: {
  children: ReactNode
  bottom?: ReactNode
  /** أزرار البند («تحقّق»…): بالورقة بتروح عالشريط الثابت تحت إذا في */
  dock?: ReactNode
  onReveal?: () => void
}) {
  const t = useT()
  const onReveal = useContext(AnswerContext).exam ? undefined : reveal
  const dockSlot = useContext(DockSlotContext)
  // جوّا الورقة: البند والنتيجة ورا بعض تحت السؤال، و«أظهر الحل» أيقونة بالشريط تحت (التصحيح بيمشي لحالو)
  if (useContext(InlineContext)) {
    const bottom = under ?? (dockSlot ? undefined : dock)
    return (
      <div className="flex flex-col">
        {children}
        {!bottom && !dock && onReveal && <RevealButton onClick={onReveal} className="mt-3" />}
        {bottom && <div className="mt-2">{bottom}</div>}
        {!under && dock && dockSlot && createPortal(dock, dockSlot)}
      </div>
    )
  }
  const bottom = under ?? dock
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex-1 overflow-y-auto px-5 pt-2 pb-5">{children}</div>
      {bottom ? (
        <div className="shrink-0">{bottom}</div>
      ) : (
        onReveal && (
          <div className="shrink-0 px-5 pt-1 pb-[calc(env(safe-area-inset-bottom)+12px)]">
            <button
              type="button"
              onClick={onReveal}
              className="flex h-12 w-full items-center justify-center gap-1.5 rounded-2xl bg-sheet-card text-[15px] font-bold text-primary active:scale-[0.98]"
            >
              <IconRenderer name="magic_outlined" width={19} height={19} />
              {t('lesson.dontKnow')}
            </button>
          </div>
        )
      )}
    </div>
  )
}

export type ChoiceState = 'idle' | 'picked-right' | 'picked-wrong' | 'reveal' | 'dim'

export const stateOf = (i: number, picked: number | null, answer: number): ChoiceState => {
  if (picked === null) return 'idle'
  if (i === picked) return i === answer ? 'picked-right' : 'picked-wrong'
  if (i === answer) return 'reveal'
  return 'dim'
}

/** لون حالة الخيار بعد الإجابة: صح أخضر، غلط أحمر بهزّة، الصح ينكشف، والباقي بيبهت */
const stateColors = (s: ChoiceState) =>
  cn(
    s === 'picked-right' && 'border-good-strong bg-good-soft text-good',
    s === 'picked-wrong' && 'animate-[shake_0.3s] border-bad bg-bad-soft text-bad',
    s === 'reveal' && 'border-good-strong bg-sheet-card text-good',
    s === 'dim' && 'border-rule bg-sheet-card opacity-45',
  )

// أزرار الخيارات: زر عادي بسيط (إطار رفيع وزوايا مدوّرة شوي)، بلا شكل الكيبورد المرفوع (2026-12-13)
const BTN = 'w-full rounded-xl border-[1.5px] font-bold transition-colors'
const idle = (s: ChoiceState) => s === 'idle' && 'border-rule bg-card active:bg-sheet-card'

/** خيار كبير بأيقونة (صحيح/خطأ، منتهية/دورية) */
export const tileClass = (s: ChoiceState) => cn(BTN, 'flex min-h-24 flex-col items-center justify-center gap-2 text-lg', idle(s), stateColors(s))

/** خيار رقم أو معادلة */
export const keycapClass = (s: ChoiceState) => cn(BTN, 'grid min-h-13 place-items-center px-3 py-2 text-[18px]', idle(s), stateColors(s))

/** سطر خيار متل ورقة الامتحان: حرف بدائرة + الخيار */
export const optionClass = (s: ChoiceState) => cn(BTN, 'flex min-h-12 items-center gap-3 px-3 py-2.5 text-start text-[16px]', idle(s), stateColors(s))

/** خيار نص (نعم/لا، جملة تعليل) */
export const pillClass = (s: ChoiceState) => cn(BTN, 'flex min-h-12 items-center justify-center gap-2 px-3 py-2 text-center text-[15px] leading-[1.7]', idle(s), stateColors(s))
