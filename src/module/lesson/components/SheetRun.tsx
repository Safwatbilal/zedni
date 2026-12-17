import { realWhy } from '../why'
import { subjectOfLesson } from '@/module/home/data'
import { useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { lettersOf, OptionsTable, printLines, TfTable } from '@/module/exam/PaperSheet'
import { LESSONS } from '../content'
import { useMistakes } from '../mistakes'
import type { Entry } from '../practice'
import { itemMarks, type Item } from '../types'
import ExplainSheet from './explain/ExplainSheet'
import { ItemFigure } from './explain/Figure'
import { ItemGraph } from './explain/Graph'
import ItemView, { PaperFrame, RunShell } from './ItemView'
import { Passage } from './ExerciseItem'
import { isLatin } from './shared'
import { LessonTextBox, textMode } from './LessonText'
import MathText from './MathText'
import { AnswerContext, InlineContext, MarksContext, RulesContext, RevealSlotContext, DockSlotContext } from './rules-context'
import { recordAnswer } from '@/module/progress/sync'
import { itemId, useQStates, type QState } from '@/module/progress/states'
import SectionDone from './SectionDone'

// التدريب بشكل ورقة الامتحان، بس التصحيح فوري:
//   الأسئلة مطبوعة عالورقة، 10 بكل ورقة (وبآخرها «الورقة التالية»).
//   «اختر» و«صح/غلط» بيتجاوبوا عالورقة، وأول ما يختار: الصح أخضر، واختياره الغلط أحمر، وتحت السؤال «الشرح ▾».
//   الباقي (أكمل، تمارين، مسائل، تسميع…) بزر «حُلَّ السؤال» بيفتح خطواته فوق الورقة، وبيرجع لنفس المحل مع ✓ أو ✗.
//   أول جواب هو المحسوب (ما بيتغيّر بعد ما بيّن الصح). الغلط بينحفظ بالأخطاء بمكانه الأصلي متل SectionRun.

const PAGE = 10

// Practice only: what the student did on this question before this visit (case 7 of docs/backend-content.md)
const STATE_NOTE: Partial<Record<QState, { key: string; cls: string; icon: 'tick_outlined' | 'mindset_outlined' }>> = {
  mastered: { key: 'lesson.stateMastered', cls: 'bg-good-soft text-good', icon: 'tick_outlined' },
  wrong: { key: 'lesson.stateWrong', cls: 'bg-bad-soft text-bad', icon: 'mindset_outlined' },
}

/**
 * الورقات: «اختر» و«صح/غلط» ورا بعض، 10 بالورقة. أي سؤال غيرهن (أكمل، رسمة، تمرين…) لحالو بورقة،
 * وبيتنقّل بينهن بأسهم فوق (يمين = السابق، يسار = التالي)
 */
function pagesOf(entries: Entry[]): [number, number][] {
  const out: [number, number][] = []
  let i = 0
  while (i < entries.length) {
    if (!inlineKind(entries[i].item)) {
      out.push([i, i + 1])
      i++
      continue
    }
    let j = i
    while (j < entries.length && j - i < PAGE && inlineKind(entries[j].item)) j++
    out.push([i, j])
    i = j
  }
  return out
}

/** نتيجة سؤال: صح كامل؟ وكم درجة أخد */
type Res = { ok: boolean; got: number; pick?: number }

const inlineKind = (item: Item) => item.kind === 'mcq' || item.kind === 'tf'

export default function SheetRun({
  entries,
  title,
  extra,
  closeTo,
  onFinish,
  next,
  onBack,
  track = true,
  notes,
  doneLabel,
}: {
  entries: Entry[]
  title: string
  /** سطر التعليمة أول الورقة */
  extra?: ReactNode
  closeTo: string
  onFinish?: (score: number, max: number) => void
  next?: { label: string; go: () => void }
  onBack: () => void
  /** الغلط بينحفظ بالأخطاء والصح بينشال (أسئلة الدورات: لا، ما إلها مكان بالدرس) */
  track?: boolean
  /** سطر صغير فوق كل سؤال (من أي دورة) */
  notes?: string[]
  /** بالنتيجة: اسم الدرجة («صحّحت») وزر الرجوع */
  doneLabel?: { score?: string; heading?: string; back?: string }
}) {
  const t = useT()
  const { add, remove } = useMistakes()
  // الفيزياء والكيمياء بلا درجات: النتيجة = عدد الإجابات الصحيحة
  // حالياً بلا درجات بـ «تدرّب» (النتيجة = عدد الإجابات الصحيحة). الدرجات لسا بالداتا، رجّعها بهالسطر:
  // const marks = !entries.every((e) => noMarksLesson(e.ref.lessonId))
  const marks = false
  const max = useMemo(() => (marks ? entries.reduce((n, e) => n + itemMarks(e.item), 0) : entries.length), [entries, marks])
  const sheets = useMemo(() => pagesOf(entries), [entries])
  const pages = sheets.length
  const [page, setPage] = useState(0)
  const [res, setRes] = useState<Record<number, Res>>({})
  const [startedAt] = useState(() => Date.now())
  const [endedAt, setEndedAt] = useState(0)
  const scroller = useRef<HTMLDivElement>(null)
  // الشريط الثابت تحت: أيقونات (صوت، «أظهر الحل») + أزرار البند («تحقّق») + «إنهاء التدريب» بآخر ورقة
  const [iconSlot, setIconSlot] = useState<HTMLElement | null>(null)
  const [dockSlot, setDockSlot] = useState<HTMLElement | null>(null)

  const answered = Object.keys(res).length
  const counted = Object.values(res)
  const score = counted.reduce((n, r) => n + (marks ? r.got : r.ok ? 1 : 0), 0)
  const right = counted.filter((r) => r.ok).length

  // كل جواب بيمرق من سياق RunShell (عدّاد ✓ ✗ بالهيدر)
  const ctx = useMemo(() => ({ record: () => {}, scoring: true }), [])

  // States as they were when the visit started: answering here does not change the notes on screen
  const [before] = useState(() => useQStates.getState().items)

  const settle = (i: number, r: Res) => {
    setRes((x) => ({ ...x, [i]: r }))
    const e = entries[i]
    recordAnswer({ item: e.item, lessonId: e.ref.lessonId, correct: r.ok, score: r.got, max: itemMarks(e.item), mode: 'practice' })
    if (!track) return
    if (r.ok) remove(entries[i].ref)
    else add(entries[i].ref)
  }

  const finish = () => {
    setEndedAt(Date.now())
    onFinish?.(score, max)
  }
  const goPage = (p: number) => {
    setPage(p)
    scroller.current?.scrollTo({ top: 0 })
  }

  if (endedAt)
    return (
      <RunShell progress={1} closeTo={closeTo}>
        <SectionDone
          title={title}
          score={score}
          max={max}
          heading={doneLabel?.heading}
          scoreLabel={doneLabel?.score ?? (marks ? undefined : t('lesson.yourRight'))}
          backLabel={doneLabel?.back}
          right={right}
          seconds={Math.round((endedAt - startedAt) / 1000)}
          next={next}
          onBack={onBack}
        />
      </RunShell>
    )

  const [from, to] = sheets[page]
  const slice = entries.slice(from, to)
  // سؤال لحالو بالورقة: بينفتح حلّو مباشرة (ما في داعي لزر «حُلَّ السؤال»)
  const solo = slice.length === 1 && !inlineKind(slice[0].item)
  const last = page + 1 >= pages

  return (
    <MarksContext.Provider value={marks}>
      <AnswerContext.Provider value={ctx}>
        <RunShell
          progress={answered / entries.length}
          count={`${answered}/${entries.length}`}
          closeTo={closeTo}
          tally={{ right, wrong: counted.length - right }}
          // حالياً بلا «الورقة 1 من 7»: العدّاد (0/7) بيعبّر عنها
          // aside={pages > 1 ? <span className="rounded-full border border-border px-2 py-0.5 text-xs font-black text-ink-3 tabular-nums">{t('lesson.sheetN', { n: page + 1, m: pages })}</span> : undefined}
        >
          <PaperFrame title={title}>
            <div ref={scroller} className="min-h-0 flex-1 overflow-y-auto px-5 pt-1 pb-6">
              {extra && <div className="mb-3 text-[13px] font-bold text-ink-3">{extra}</div>}
              <ol className="flex flex-col divide-y divide-ink/12 [&>li]:py-5 [&>li:first-child]:pt-0">
                {slice.map((e, j) => (
                  <Question key={from + j} solo={solo} slots={solo ? { icon: iconSlot, dock: dockSlot } : undefined} n={from + j + 1} showText={textShown(slice, j)} note={notes?.[from + j]} state={before[itemId(e.item) ?? '']?.s} entry={e} res={res[from + j]} onSettle={(r) => settle(from + j, r)} />
                ))}
              </ol>
            </div>
            {/* الشريط ثابت تحت (برّا السكرول): كل أزرار الحل هون. التنقّل بين الورقات بالأسهم فوق، فما في «الورقة التالية» */}
            {/* الشريط ثابت تحت: السابق عاليمين والتالي عاليسار، وبالنص أزرار الحل (صوت، «أظهر الحل»، إرسال) و«إنهاء التدريب» */}
            <div className="shrink-0 border-t border-ink/10 px-4 pt-2 pb-[calc(env(safe-area-inset-bottom)+8px)] [&:not(:has(button))]:hidden">
              <div className="flex items-center gap-2">
                {pages > 1 && (
                  <button
                    type="button"
                    aria-label={t('lesson.prev')}
                    disabled={page === 0}
                    onClick={() => goPage(page - 1)}
                    className="grid size-10 shrink-0 place-items-center rounded-full border border-rule text-ink-2 active:bg-sheet-card disabled:opacity-25"
                  >
                    <IconRenderer name="arrow_right_outlined" width={18} height={18} />
                  </button>
                )}
                <div className="flex min-w-0 flex-1 items-center justify-center gap-3">
                  <span ref={setIconSlot} className="flex shrink-0 gap-3 empty:hidden" />
                  <div ref={setDockSlot} className="flex empty:hidden" />
                  {last && (!solo || res[from]) && (
                    <button type="button" onClick={finish} className="h-10 rounded-full bg-primary px-5 text-[14px] font-black text-primary-foreground active:scale-[0.98]">
                      {t('lesson.sheetFinish')}
                    </button>
                  )}
                </div>
                {pages > 1 && (
                  <button
                    type="button"
                    aria-label={t('lesson.next')}
                    disabled={last}
                    onClick={() => goPage(page + 1)}
                    className="grid size-10 shrink-0 place-items-center rounded-full border border-rule text-ink-2 active:bg-sheet-card disabled:opacity-25"
                  >
                    <IconRenderer name="arrow_left_outlined" width={18} height={18} />
                  </button>
                )}
              </div>
            </div>
          </PaperFrame>

        </RunShell>
      </AnswerContext.Provider>
    </MarksContext.Provider>
  )
}

/** سؤال عالورقة: رقمه ونصه متل الورقة، وتحته الجواب (فوري) أو «حُلَّ السؤال» */
// The lesson's text is printed once above a run of questions on the same text (same lesson, same diacritics mode)
const textKey = (e: Entry) => {
  const m = LESSONS[e.ref.lessonId]?.rules?.text && textMode(e.item)
  return m ? `${e.ref.lessonId}:${m}` : ''
}
const textShown = (slice: Entry[], j: number) => !!textKey(slice[j]) && (j === 0 || textKey(slice[j - 1]) !== textKey(slice[j]))

function Question({
  n,
  note,
  state,
  entry,
  res,
  onSettle,
  solo,
  slots,
  showText,
}: {
  n: number
  /** Print the lesson's text (poem) above this question: first of a run on the same text */
  showText?: boolean
  note?: string
  /** The question's state before this visit */
  state?: QState
  entry: Entry
  res?: Res
  onSettle: (r: Res) => void
  solo?: boolean
  /** الشريط الثابت تحت (بس لما السؤال لحالو بالورقة) */
  slots?: { icon: HTMLElement | null; dock: HTMLElement | null }
}) {
  const t = useT()
  const marks = useContext(MarksContext)
  const { record } = useContext(AnswerContext)
  const item = entry.item
  const inline = inlineKind(item)
  const mark = itemMarks(item)
  // «حُلَّ السؤال» بيفتح الحل تحت السؤال بنفس الورقة. التمرين بيضل حلّو مكتوب بعد ما يخلص
  // سؤال حلّو عالشكل (اكبس على الشكل، ارسم بالمعلم): الشكل شغّال من أول ما تشوفو، بلا زر «حُلَّ السؤال»
  const onFig = item.kind === 'pick' || item.kind === 'plot'
  const [open, setOpen] = useState(onFig || !!solo)
  const [why, setWhy] = useState(false)
  const exercise = item.kind === 'exercise'
  // «أكمل»: الفراغات بتنملى بنفس السطر المطبوع (السطر نفسو بينحل)، والتمرين بيضل حلّو مكتوب: الاتنين بيضلّوا مفتوحين بعد ما يخلصوا
  const inLine = item.kind === 'complete'
  // السؤال لحالو بالورقة كمان بيضل مفتوح بعد ما يخلص (ما بتختفي الرسمة والخانات)
  const keep = exercise || inLine || onFig || !!solo
  const solving = open && (!res || keep)
  // السؤال المطبوع بيضل متل ما هو. بس الشكل اللي بينرسم ليتحل (اكبس على الشكل، ارسم بالمعلم) ما بيتكرر
  const hideFig = solving && onFig
  // ورقة الرياضيات بحروف لاتينية (A B C D)، والعلوم والديانة والفيزياء بعربية (أ ب ج د)
  const math = subjectOfLesson(entry.ref.lessonId) === 'math'
  // English passage: number on the left (LTR), «عربي» toggle under practice, and while it's being
  // solved the parts aren't printed here too (the solver below already heads each part)
  const latin = 'q' in item && typeof item.q === 'string' && isLatin(item.q)
  const en = exercise && latin

  const pick = (v: number) => {
    if (res) return // أول جواب هو المحسوب
    const ok = item.kind === 'mcq' ? v === item.answer : item.kind === 'tf' ? (v === 1) === item.answer : false
    record(ok, mark)
    onSettle({ ok, got: ok ? mark : 0, pick: v })
  }

  return (
    <li>
      {note && <span className="mb-1 inline-block rounded-full border border-border px-2 py-0.5 text-[11px] font-bold text-ink-3">{note}</span>}
      {state && STATE_NOTE[state] && (
        <span className={cn('mb-1.5 ms-1 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-black', STATE_NOTE[state].cls)}>
          <IconRenderer name={STATE_NOTE[state].icon} width={12} height={12} />
          {t(STATE_NOTE[state].key)}
        </span>
      )}
      {/* Arabic: which poem/text this question is about, with its numbered lines on tap */}
      {showText && (
        <RulesContext.Provider value={LESSONS[entry.ref.lessonId]?.rules ?? null}>
          <LessonTextBox item={item} className="mb-3" />
        </RulesContext.Provider>
      )}
      <div dir={latin ? 'ltr' : undefined} className="flex items-start gap-1.5 text-[14.5px] leading-[1.9] font-bold">
        <span className="shrink-0 font-black">{n})</span>
        <div className="min-w-0 flex-1">
          {solving && inLine ? (
            <InlineSolve
          entry={entry}
          slots={slots}
          onSettle={(r) => {
            onSettle(r)
            if (!keep) setOpen(false)
          }}
        />
          ) : en && item.kind === 'exercise' ? (
            <>
              <Passage item={item} sheet />
              {!solving && item.parts.map((p, i) => <MathText key={i} text={`${i + 1}) ${p.q}`} className="mt-2 block" />)}
            </>
          ) : (
            printLines(item).map((line, i) => <MathText key={i} text={line} className="block" />)
          )}
        </div>
      </div>
      {!hideFig && item.graph && (
        <div className="pt-1">
          <ItemGraph graph={item.graph} />
        </div>
      )}
      {!hideFig && item.figure && (
        <div className="pt-1">
          <ItemFigure fig={item.figure} />
        </div>
      )}

      {item.kind === 'mcq' && <OptionsTable item={item} picked={res?.pick} onPick={pick} disabled={!!res} answer={item.answer} letters={math ? undefined : lettersOf(entry.ref.lessonId)} />}
      {item.kind === 'tf' && <TfTable picked={res?.pick} onPick={pick} disabled={!!res} answer={item.answer} />}

      {solving && !inLine && (
        <div className="mt-3">
        <InlineSolve
          entry={entry}
          slots={slots}
          onSettle={(r) => {
            onSettle(r)
            if (!keep) setOpen(false)
          }}
        />
        </div>
      )}

      {(!solving || res) && <div className="mt-2 flex min-h-9 items-center justify-end gap-2">
        {/* النتيجة: ✓ أو ✗ (والدرجة) */}
        {res && (
          <span className={cn('me-auto flex items-center gap-1 text-[13px] font-black', res.ok ? 'text-good' : 'text-bad')}>
            <IconRenderer name={res.ok ? 'tick_outlined' : 'close_outlined'} width={15} height={15} />
            {t(res.ok ? 'lesson.sheetRight' : 'lesson.sheetWrong')}
            {marks && <span className="tabular-nums">· {res.got}/{mark}</span>}
          </span>
        )}
        {inline && res && (realWhy(entry.item.why) || entry.item.explain) && (
          <button type="button" onClick={() => setWhy((v) => !v)} className="flex h-9 items-center gap-1 rounded-full border border-rule ps-3.5 pe-2.5 text-[13px] font-bold active:bg-sheet-card">
            {t('lesson.explainTitle')}
            <IconRenderer name="caret_down_outlined" className={cn('size-4 text-ink-3 transition-transform', why && 'rotate-180')} />
          </button>
        )}
        {!inline && !res && (
          <button type="button" onClick={() => setOpen(true)} className="flex h-9 items-center gap-1.5 rounded-full border-[1.5px] border-primary px-3.5 text-[13px] font-black text-primary active:scale-[0.97]">
            <IconRenderer name="edit_outlined" width={15} height={15} />
            {t('exam.solve')}
          </button>
        )}
      </div>}
      {why && res && <InlineExplain entry={entry} res={res} onClose={() => setWhy(false)} />}
    </li>
  )
}

/** «الشرح» تحت سؤال «اختر/صح-غلط»: نفس لوحة الشرح */
function InlineExplain({ entry, res, onClose }: { entry: Entry; res?: Res; onClose: () => void }) {
  const t = useT()
  const marks = useContext(MarksContext)
  const item = entry.item
  const answer =
    item.kind === 'mcq' ? (
      <>
        {lettersOf(entry.ref.lessonId)[item.answer]}) <MathText text={item.options[item.answer]} />
      </>
    ) : item.kind === 'tf' ? (
      t(item.answer ? 'lesson.true' : 'lesson.false')
    ) : undefined
  return (
    <RulesContext.Provider value={LESSONS[entry.ref.lessonId]?.rules ?? null}>
      <ExplainSheet
        explain={item.explain}
        why={item.why}
        answer={answer}
        lost={marks && res && !res.ok ? itemMarks(item) - res.got : 0}
        page={item.page}
        onClose={onClose}
        inline
      />
    </RulesContext.Provider>
  )
}

/** حل السؤال تحتو بنفس الورقة (مع التصحيح والشرح الفوري) */
function InlineSolve({ entry, slots, onSettle }: { entry: Entry; slots?: { icon: HTMLElement | null; dock: HTMLElement | null }; onSettle: (r: Res) => void }) {
  const parent = useContext(AnswerContext)
  const got = useRef(0)
  const ctx = useMemo(
    () => ({
      ...parent,
      record: (ok: boolean, mark: number, gained = 0) => {
        parent.record(ok, mark, gained)
        got.current += ok ? mark : gained
      },
    }),
    [parent],
  )
  const done = useCallback((perfect: boolean) => onSettle({ ok: perfect, got: got.current }), [onSettle])
  return (
    <RulesContext.Provider value={LESSONS[entry.ref.lessonId]?.rules ?? null}>
      <AnswerContext.Provider value={ctx}>
        <InlineContext.Provider value>
        <RevealSlotContext.Provider value={slots?.icon ?? null}>
        <DockSlotContext.Provider value={slots?.dock ?? null}>
            <ItemView item={entry.item} onDone={done} onProgress={() => {}} />
        </DockSlotContext.Provider>
        </RevealSlotContext.Provider>
        </InlineContext.Provider>
      </AnswerContext.Provider>
    </RulesContext.Provider>
  )
}
