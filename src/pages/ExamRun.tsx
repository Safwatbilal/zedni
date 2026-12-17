import { useGoBack } from '@/hooks/use-go-back'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import { randomPaper } from '@/module/exam/build'
import { questionScore, type Paper } from '@/module/exam/paper'
import PaperSheet, { answeredIn, isInline, lettersOf } from '@/module/exam/PaperSheet'
import { paperById } from '@/module/exam/papers'
import { useExamAttempts, type Attempt } from '@/module/exam/store'
import { useOwned } from '@/module/home/store'
import { subjectOfLesson } from '@/module/home/data'
import { MATH_LESSON_IDS } from '@/module/home/progress'
import ItemView, { RunShell, PaperFrame } from '@/module/lesson/components/ItemView'
import { AnswerContext, InlineContext, PaperContext, RulesContext } from '@/module/lesson/components/rules-context'
import { LESSONS } from '@/module/lesson/content'
import ExplainSheet from '@/module/lesson/components/explain/ExplainSheet'
import MathText from '@/module/lesson/components/MathText'
import { newExamId, recordAnswer, recordExam } from '@/module/progress/sync'
import { itemId } from '@/module/progress/states'
import { itemMarks } from '@/module/lesson/types'

// /exams/run         نموذج عشوائي بقالب 2026 (اختر 7 من 9 …)
// /exams/paper/:id   دورة كاملة متل ما انطرحت
//
// متل يوم الامتحان: الوقت بينزل من أول الورقة.
// الورقة كلها متل الورقة المطبوعة (PaperSheet): «اختر» و«صح/غلط» بيتجاوبوا عليها فوراً،
// و«أكمل» والتمارين والمسائل بزر «حلّ» بيفتح خطواتها فوق الورقة وبيرجع لنفس المحل.
// وضع الامتحان: بلا «لا أعرف» وبلا شرح. بالآخر الدرجة من 600 وكل سؤال بدرجته، والكبس عليه = مراجعة مع الشرح.
export default function ExamRun() {
  const owned = useOwned().includes('math')
  const { id } = useParams()
  const paper = useMemo(() => (id ? paperById(id) : randomPaper(MATH_LESSON_IDS)), [id])
  const addAttempt = useExamAttempts((s) => s.add)
  const back = '/subject/math/exams'
  if (!owned || !paper) return <Navigate to={back} replace />
  return <ExamRunner paper={paper} back={back} onSave={addAttempt} />
}

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
const key = (pi: number, qi: number) => `${pi}:${qi}`

/** مشغّل ورقة متل يوم الامتحان. بيستعمله كمان «نموذج امتحاني» لقسم واحد (ورقة بجزء واحد) */
export function ExamRunner({
  paper,
  back,
  onSave: addAttempt,
  backLabel,
  again,
  record,
}: {
  paper: Paper
  back: string
  onSave: (a: Attempt) => void
  /**
   * A paper of downloaded content: also sent to the backend as an exam record (subject, units, the exam part numbers
   * (1 – 12 in religion), in the order of paper.parts). Without it the answers count as practice.
   */
  record?: { subjectId: string; units: number[]; partNs: number[] }
  /** نص زر الرجوع بالنتيجة (الافتراضي «العودة إلى الدورات») */
  backLabel?: string
  /** زر «نموذج جديد» بالنتيجة */
  again?: { label: string; go: () => void }
}) {
  const goBack = useGoBack()
  const t = useT()

  // جواب «اختر» و«صح/غلط» عالورقة، والأسئلة المحلولة (خطوات)، ودرجات الخطوات
  const [picks, setPicks] = useState<Record<string, number>>({})
  const [solved, setSolved] = useState<Record<string, boolean>>({})
  const [earned, setEarned] = useState<Record<string, number>>({})
  // السؤال اللي عم ينحل هلق (فوق الورقة، والورقة بتضل بمحلها)
  const [solving, setSolving] = useState<{ pi: number; qi: number } | null>(null)
  const [chosen, setChosen] = useState<Record<number, number[]>>({})
  const [startedAt] = useState(() => Date.now())
  const [now, setNow] = useState(() => Date.now())
  const [result, setResult] = useState<Attempt | null>(null)
  const [review, setReview] = useState<{ pi: number; qi: number } | null>(null)

  const left = Math.max(0, paper.minutes * 60 - Math.floor((now - startedAt) / 1000))
  const done = result !== null

  // كم سؤال مطلوب بالورقة كلها، وكم جاوب
  const need = paper.parts.reduce((s, p) => s + (p.choose ?? p.questions.length), 0)
  const got = paper.parts.reduce((s, p, pi) => s + Math.min(answeredIn(p, pi, picks, solved), p.choose ?? p.questions.length), 0)

  const finish = useCallback(() => {
    // الدرجات: «اختر/صح-غلط» من الورقة + الخطوات من الحل
    const marks: Record<string, number> = { ...earned }
    const sel: Record<number, number[]> = {}
    paper.parts.forEach((p, pi) => {
      p.questions.forEach((q, qi) => {
        const k = key(pi, qi)
        const v = picks[k]
        if (v === undefined || !isInline(q)) return
        const item = q.items[0]
        const ok = item.kind === 'mcq' ? v === item.answer : item.kind === 'tf' ? (v === 1) === item.answer : false
        marks[k] = ok ? itemMarks(item) : 0
      })
      if (p.choose !== undefined) sel[pi] = p.questions.map((_, qi) => qi).filter((qi) => picks[key(pi, qi)] !== undefined || solved[key(pi, qi)])
    })
    const end = Date.now()
    const examId = record ? newExamId() : undefined
    const parts: Attempt['parts'] = []
    const lessons = new Map<string, { got: number; max: number }>()
    paper.parts.forEach((p, pi) => {
      const qs = p.choose !== undefined ? sel[pi] : p.questions.map((_, i) => i)
      const max = p.choose !== undefined ? p.questions[0].marks * p.choose : p.questions.reduce((s, q) => s + q.marks, 0)
      let score = 0
      qs.forEach((qi) => {
        const q = p.questions[qi]
        const g = questionScore(q, marks[key(pi, qi)] ?? 0)
        score += g
        // Question states (no note shows in exams, but the answer counts)
        const k = key(pi, qi)
        const item = q.items[0]
        if (q.items.length === 1 && (picks[k] !== undefined || solved[k])) {
          const m = itemMarks(item)
          const got = marks[k] ?? 0
          recordAnswer({ item, lessonId: q.lessons[0], correct: got >= m, score: got, max: m, mode: 'exam', examId })
        }
        q.lessons.forEach((id) => {
          const l = lessons.get(id) ?? { got: 0, max: 0 }
          l.got += g / q.lessons.length
          l.max += q.marks / q.lessons.length
          lessons.set(id, l)
        })
      })
      parts.push({ title: p.title, score, max })
    })
    const a: Attempt = {
      at: end,
      paper: paper.id,
      label: paper.label,
      total: parts.reduce((s, p) => s + p.score, 0),
      max: paper.total,
      seconds: Math.round((end - startedAt) / 1000),
      parts,
      lessons: [...lessons].map(([id, l]) => ({ id, got: Math.round(l.got), max: Math.round(l.max) })),
    }
    addAttempt(a)
    // Only papers whose questions come from the backend (they have ids): the rest is unknown to the server
    const itemIds = paper.parts.flatMap((p) => p.questions.flatMap((q) => q.items.map(itemId).filter((x): x is string => !!x)))
    if (record && examId && itemIds.length)
      recordExam({
        id: examId,
        subjectId: record.subjectId,
        units: record.units,
        startedAt,
        finishedAt: end,
        timeLimit: paper.minutes ? paper.minutes * 60 : null,
        score: a.total,
        max: a.max,
        parts: parts.map((p, i) => ({ n: record.partNs[i] ?? i + 1, score: p.score, max: p.max })),
        itemIds,
      })
    setEarned(marks)
    setChosen(sel)
    setSolving(null)
    setResult(a)
  }, [paper, picks, solved, earned, startedAt, addAttempt, record])

  // العدّاد: كل ثانية، ولما يوصل للصفر الورقة بتنسلّم
  useEffect(() => {
    if (done) return
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [done])
  useEffect(() => {
    if (!done && left === 0) finish()
  }, [left, done, finish])

  const onPick = useCallback(
    (k: string, v: number | undefined) =>
      setPicks((p) => {
        if (v !== undefined) return { ...p, [k]: v }
        const { [k]: _, ...others } = p
        return others
      }),
    [],
  )
  // «حلّ»: من أول السؤال (إعادة الحل بتمسح درجته القديمة)
  const onSolve = useCallback((pi: number, qi: number) => {
    setEarned((e) => ({ ...e, [key(pi, qi)]: 0 }))
    setSolving({ pi, qi })
  }, [])

  // ── النتيجة: نفس الورقة مصحّحة، و«راجع الحل» (السؤال من جديد بوضع الدرس، مع الشرح) فوقها بلا ما تضيع مكانك
  if (done && result)
    return (
      <>
        <Result
          paper={paper}
          result={result}
          picks={picks}
          solved={solved}
          chosen={chosen}
          earned={earned}
          onReview={setReview}
          onBack={() => goBack(back)}
          backLabel={backLabel}
          again={again}
        />
        {review && (
          <div className="fixed inset-0 z-50 bg-cream">
            <div className="app-column">
              <Review paper={paper} at={review} back={back} onClose={() => setReview(null)} />
            </div>
          </div>
        )}
      </>
    )

  return (
    <>
      {/* «سلّم الورقة» فوق بالهيدر (جنب الوقت)، والورقة ملزوقة بالأطراف بلا حواف */}
      <RunShell
        progress={got / Math.max(need, 1)}
        count={fmt(left)}
        closeTo={back}
        aside={
          <button
            type="button"
            onClick={finish}
            className="flex h-9 items-center gap-1.5 rounded-full bg-primary ps-3.5 pe-2 text-[13px] font-black text-primary-foreground active:scale-95"
          >
            {t('exam.submit')}
            <span className="rounded-full bg-white/25 px-1.5 py-0.5 text-[11px] tabular-nums" dir="ltr">
              {got}/{need}
            </span>
          </button>
        }
      >
        <div className="min-h-0 flex-1 overflow-y-auto bg-white pb-[calc(env(safe-area-inset-bottom)+16px)]">
          <PaperSheet
            paper={paper}
            head={{ subject: t(`subjects.${subjectOfLesson(paper.parts[0]?.questions[0]?.lessons[0] ?? '')}`), label: paper.label, minutes: paper.minutes, total: paper.total }}
            picks={picks}
            solved={solved}
            onPick={onPick}
            onSolve={onSolve}
            solving={
              solving && {
                ...solving,
                node: (
                  <Solver
                    key={key(solving.pi, solving.qi)}
                    paper={paper}
                    at={solving}
                    onEarn={(add) => setEarned((e) => ({ ...e, [key(solving.pi, solving.qi)]: (e[key(solving.pi, solving.qi)] ?? 0) + add }))}
                    onClose={(started) => {
                      if (started) setSolved((s) => ({ ...s, [key(solving.pi, solving.qi)]: true }))
                      setSolving(null)
                    }}
                  />
                ),
              }
            }
          />
        </div>
      </RunShell>
    </>
  )
}

/** حل سؤال بخطوات (أكمل، تمرين، مسألة) تحتو بنفس الورقة: بنوده ورا بعض بوضع الامتحان، وبالآخر بيتسكّر ومكتوب «تمّ الحل» */
function Solver({
  paper,
  at,
  onEarn,
  onClose,
}: {
  paper: Paper
  at: { pi: number; qi: number }
  onEarn: (add: number) => void
  /** started = بلّش يحل (حتى لو سكّر بالنص): بيصير من الأسئلة المجاوَبة */
  onClose: (started: boolean) => void
}) {
  const t = useT()
  const q = paper.parts[at.pi].questions[at.qi]
  const [i, setI] = useState(0)
  const [touched, setTouched] = useState(false)
  const record = useCallback(
    (ok: boolean, mark: number, gained = 0) => {
      setTouched(true)
      const add = ok ? mark : gained
      if (add) onEarn(add)
    },
    [onEarn],
  )
  const ctx = useMemo(() => ({ record, scoring: true, exam: true }), [record])
  return (
    <div className="exam-paper">
      <RulesContext.Provider value={LESSONS[q.lessons[0]]?.rules ?? null}>
        <AnswerContext.Provider value={ctx}>
          <PaperContext.Provider value>
            <InlineContext.Provider value>
              <ItemView
                key={i}
                item={q.items[i]}
                onDone={() => {
                  if (i + 1 < q.items.length) setI(i + 1)
                  else onClose(true)
                }}
                onProgress={() => {}}
              />
            </InlineContext.Provider>
          </PaperContext.Provider>
        </AnswerContext.Provider>
      </RulesContext.Provider>
      <button type="button" onClick={() => onClose(touched || i > 0)} className="mt-3 text-[13px] font-bold text-ink-3">
        {t('exam.closeSolve')}
      </button>
    </div>
  )
}

/** النتيجة: الدرجة من 600 فوق، وتحتها نفس الورقة مصحّحة (✓/✗ لكل سؤال، الصح بالأخضر، «الشرح» و«راجع الحل») */
function Result({
  paper,
  result,
  picks,
  solved,
  chosen,
  earned,
  onReview,
  onBack,
  backLabel,
  again,
}: {
  paper: Paper
  result: Attempt
  picks: Record<string, number>
  solved: Record<string, boolean>
  chosen: Record<number, number[]>
  earned: Record<string, number>
  onReview: (at: { pi: number; qi: number }) => void
  onBack: () => void
  backLabel?: string
  again?: { label: string; go: () => void }
}) {
  const t = useT()
  const [explain, setExplain] = useState<{ pi: number; qi: number } | null>(null)
  const pct = result.total / result.max
  const eq = explain && paper.parts[explain.pi].questions[explain.qi]
  const eItem = eq?.items[0]
  return (
    <div className="flex h-dvh flex-col bg-cream text-ink">
      <div className="flex shrink-0 items-center gap-2 border-b border-border px-4 pt-[calc(env(safe-area-inset-top)+10px)] pb-2.5">
        <button type="button" aria-label={t('home.close')} onClick={onBack} className="grid size-9 shrink-0 place-items-center rounded-full border border-border bg-card text-ink-2 active:scale-95">
          <IconRenderer name="close_outlined" width={18} height={18} />
        </button>
        <p className="flex-1 text-center text-[16px] font-black">{t('exam.resultTitle')}</p>
        <span className="w-9 shrink-0" />
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* الدرجة */}
        <div className="border-b border-border px-5 pt-5 pb-5 text-center">
          <p className="text-sm font-bold text-ink-3">{paper.label}</p>
          <p className="mt-1 text-5xl font-black tabular-nums" dir="ltr">
            {result.total}
            <span className="text-xl text-ink-3"> / {result.max}</span>
          </p>
          <p className="mt-2 text-sm font-bold text-ink-2">
            {t(pct >= 0.9 ? 'lesson.cheerTop' : pct >= 0.7 ? 'lesson.cheerGood' : 'lesson.cheerKeep')} · {fmt(result.seconds)}
          </p>
        </div>

        <PaperSheet
          paper={paper}
          head={{ subject: t(`subjects.${subjectOfLesson(paper.parts[0]?.questions[0]?.lessons[0] ?? '')}`), label: paper.label, minutes: paper.minutes, total: paper.total }}
          picks={picks}
          solved={solved}
          onPick={() => {}}
          onSolve={() => {}}
          review={{ earned, chosen, parts: result.parts, onExplain: (pi, qi) => setExplain({ pi, qi }), onReview: (pi, qi) => onReview({ pi, qi }) }}
        />

        <div className="flex flex-col gap-2 px-5 pt-2 pb-[calc(env(safe-area-inset-bottom)+20px)]">
          {again && (
            <button type="button" onClick={again.go} className="h-12 w-full rounded-2xl bg-primary text-[16px] font-black text-primary-foreground active:scale-[0.98]">
              {again.label}
            </button>
          )}
          <button
            type="button"
            onClick={onBack}
            className={again ? 'h-12 w-full rounded-2xl border border-border text-[16px] font-black text-ink' : 'h-12 w-full rounded-2xl bg-primary text-[16px] font-black text-primary-foreground active:scale-[0.98]'}
          >
            {backLabel ?? t('exam.backToExams')}
          </button>
        </div>
      </div>

      {/* «الشرح» تحت سؤال «اختر/صح-غلط» */}
      {eq && eItem && (eItem.kind === 'mcq' || eItem.kind === 'tf') && (
        <RulesContext.Provider value={LESSONS[eq.lessons[0]]?.rules ?? null}>
          <ExplainSheet
            explain={eItem.explain}
            why={eItem.why}
            answer={
              eItem.kind === 'mcq' ? (
                <>
                  {lettersOf(eq.lessons[0])[eItem.answer]}) <MathText text={eItem.options[eItem.answer]} />
                </>
              ) : (
                t(eItem.answer ? 'lesson.true' : 'lesson.false')
              )
            }
            lost={eq.marks - questionScore(eq, earned[key(explain!.pi, explain!.qi)] ?? 0)}
            page={eItem.page}
            onClose={() => setExplain(null)}
          />
        </RulesContext.Provider>
      )}
    </div>
  )
}

/** مراجعة سؤال: بنوده من جديد مع «لا أعرف» والشرح، بلا درجة */
function Review({ paper, at, back, onClose }: { paper: Paper; at: { pi: number; qi: number }; back: string; onClose: () => void }) {
  const q = paper.parts[at.pi].questions[at.qi]
  const [i, setI] = useState(0)
  const [partial, setPartial] = useState(0)
  const ctx = useMemo(() => ({ record: () => {}, scoring: false }), [])
  useEffect(() => {
    if (i >= q.items.length) onClose()
  }, [i, q.items.length, onClose])
  const item = q.items[Math.min(i, q.items.length - 1)]
  return (
    <RulesContext.Provider value={LESSONS[q.lessons[0]]?.rules ?? null}>
      <AnswerContext.Provider value={ctx}>
        <RunShell progress={(i + partial) / q.items.length} count={`${Math.min(i + 1, q.items.length)}/${q.items.length}`} closeTo={back} onClose={onClose}>
          <PaperFrame title={q.title} page={String(item.page)} meta={`${paper.parts[at.pi].title.split(':')[0]} · ${q.from ?? paper.label}`} marks={q.marks}>
            <ItemView
              key={i}
              item={item}
              onDone={() => {
                setPartial(0)
                setI(i + 1)
              }}
              onProgress={setPartial}
            />
          </PaperFrame>
        </RunShell>
      </AnswerContext.Provider>
    </RulesContext.Provider>
  )
}
