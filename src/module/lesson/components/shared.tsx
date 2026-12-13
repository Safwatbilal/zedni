import { ItemFigure } from './explain/Figure'
import { ItemGraph } from './explain/Graph'
import { useContext, type ReactNode } from 'react'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { itemMarks, type Item } from '../types'
import { AnswerContext } from './rules-context'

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
export function ItemHead({ item }: { item: Item }) {
  const t = useT()
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2">
      {/* التسميع: اسم الطلب متل الورقة (عدّد، علّل، اذكر وظيفة…) */}
      <span className="text-[15px] font-black text-primary">{t(item.kind === 'recall' ? `science.ask.${item.ask}` : KIND_LABEL[item.kind])}</span>
      <span className="rounded-full border border-ink/15 px-2.5 py-0.5 text-xs font-bold text-ink-2">{t('lesson.marks', { n: itemMarks(item) })}</span>
      {item.exam && (
        <span className="ms-auto flex items-center gap-1 rounded-full bg-primary/12 px-2.5 py-1 text-xs font-black text-primary">
          <IconRenderer name="certificate_outlined" width={14} height={14} />
          {t('lesson.fromExam', { year: String(item.exam.year) })}
        </span>
      )}
      {item.graph && <div className="basis-full pt-2"><ItemGraph graph={item.graph} /></div>}
      {item.figure && item.kind !== 'pick' && <div className="basis-full pt-2"><ItemFigure fig={item.figure} /></div>}
    </div>
  )
}

/** حروف الخيارات متل الورقة */
export const LETTERS = ['أ', 'ب', 'ج', 'د']

/** إطار كل تمرين: المحتوى بيتمرّر، وتحت (لوحة الأرقام أو النتيجة) ثابت */
/** «لا أعرف الحل؟ أظهر الشرح»: دايماً تحت السؤال لحد ما يجاوب. بيحسب الخطوة غلط وبيفتح الشرح */
export function ItemShell({ children, bottom, onReveal: reveal }: { children: ReactNode; bottom?: ReactNode; onReveal?: () => void }) {
  const t = useT()
  const onReveal = useContext(AnswerContext).exam ? undefined : reveal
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

/** بلاطة عمودية كبيرة بأيقونة (صحيح/خطأ، منتهية/دورية) */
export const tileClass = (s: ChoiceState) =>
  cn(
    'flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 rounded-3xl border-2 border-b-[6px] text-xl font-black transition-transform',
    s === 'idle' && 'border-rule bg-sheet-card active:translate-y-1 active:border-b-2',
    stateColors(s),
  )

/** زر متل زر الكيبورد: للأرقام والكسور */
export const keycapClass = (s: ChoiceState) =>
  cn(
    'grid min-h-20 w-full place-items-center rounded-2xl border-2 border-b-[5px] px-2 py-2 text-[22px] font-bold transition-transform',
    s === 'idle' && 'border-ink/15 bg-surface active:translate-y-1 active:border-b-2',
    stateColors(s),
  )

/** سطر خيار متل ورقة الامتحان: حرف بدائرة + الخيار */
export const optionClass = (s: ChoiceState) =>
  cn(
    'flex min-h-15 w-full items-center gap-3 rounded-2xl border-2 border-b-[5px] px-3 py-2.5 text-start text-[19px] font-bold transition-transform',
    s === 'idle' && 'border-ink/15 bg-surface active:translate-y-1 active:border-b-2',
    stateColors(s),
  )

/** حبة صغيرة مدوّرة: نعم/لا */
export const pillClass = (s: ChoiceState) =>
  cn(
    'flex h-13 w-full items-center justify-center gap-2 rounded-full border-2 text-[17px] font-black transition-transform',
    s === 'idle' && 'border-ink/15 bg-sheet-card active:scale-95',
    stateColors(s),
  )
