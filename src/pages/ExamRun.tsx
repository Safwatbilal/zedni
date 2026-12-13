import { useCallback, useEffect, useMemo, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { randomPaper } from '@/module/exam/build'
import { questionScore, type Paper, type PaperQ } from '@/module/exam/paper'
import { paperById } from '@/module/exam/papers'
import { useExamAttempts, type Attempt } from '@/module/exam/store'
import { useOwned } from '@/module/home/store'
import { MATH_LESSON_IDS } from '@/module/home/progress'
import ItemView, { RunShell, SectionLine } from '@/module/lesson/components/ItemView'
import MathText from '@/module/lesson/components/MathText'
import { AnswerContext, RulesContext } from '@/module/lesson/components/rules-context'
import { LESSONS } from '@/module/lesson/content'
import { itemMarks, type Item } from '@/module/lesson/types'

// /exams/run         نموذج عشوائي بقالب 2026 (اختر 7 من 9 …)
// /exams/paper/:id   دورة كاملة متل ما انطرحت
//
// متل يوم الامتحان: الوقت بينزل من أول الورقة، وكل جزء فيه اختيار بيبلّش بشاشة «اختر N من M».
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
const qMax = (q: PaperQ) => q.items.reduce((s, it) => s + itemMarks(it), 0)

/** سطر من نص السؤال للمعاينة بشاشة الاختيار */
export function preview(item: Item) {
  const q = item.kind === 'complete' ? (item.q ?? item.lines.map((l) => l.map((s) => (typeof s === 'string' ? s : '…')).join('')).join(' ')) : item.q
  return q.split('\n')[0]
}

/** مشغّل ورقة متل يوم الامتحان. بيستعمله كمان «نموذج امتحاني» لقسم واحد (ورقة بجزء واحد) */
export function ExamRunner({
  paper,
  back,
  onSave: addAttempt,
  backLabel,
  again,
}: {
  paper: Paper
  back: string
  onSave: (a: Attempt) => void
  /** نص زر الرجوع بالنتيجة (الافتراضي «العودة إلى الدورات») */
  backLabel?: string
  /** زر «نموذج جديد» بالنتيجة */
  again?: { label: string; go: () => void }
}) {
  const navigate = useNavigate()

  const [part, setPart] = useState(0)
  // الأسئلة المختارة بكل جزء (الجزء بلا اختيار = كلهن)
  const [chosen, setChosen] = useState<Record<number, number[]>>({})
  const [pos, setPos] = useState(0) // البند الحالي ضمن بنود الجزء
  const [partial, setPartial] = useState(0)
  const [earned, setEarned] = useState<Record<string, number>>({})
  const [startedAt] = useState(() => Date.now())
  const [now, setNow] = useState(() => Date.now())
  const [result, setResult] = useState<Attempt | null>(null)
  const [review, setReview] = useState<{ pi: number; qi: number } | null>(null)

  const cur = paper.parts[part]
  const picks = cur ? (cur.choose ? chosen[part] : cur.questions.map((_, i) => i)) : undefined
  // بنود الجزء بالترتيب: كل سؤال مختار ← بنوده
  const queue = useMemo(() => (picks ?? []).flatMap((qi) => cur.questions[qi].items.map((item, ii) => ({ qi, ii, item }))), [picks, cur])

  const left = Math.max(0, paper.minutes * 60 - Math.floor((now - startedAt) / 1000))
  const done = result !== null

  const finish = useCallback(
    (marks: Record<string, number>, sel: Record<number, number[]>) => {
      const end = Date.now()
      const parts: Attempt['parts'] = []
      const lessons = new Map<string, { got: number; max: number }>()
      paper.parts.forEach((p, pi) => {
        const qs = p.choose ? (sel[pi] ?? []) : p.questions.map((_, i) => i)
        // جزء ما وصله (أو ما اختار فيه): درجته صفر من حصّته
        const max = (p.choose ?? p.questions.length) === p.questions.length ? p.questions.reduce((s, q) => s + q.marks, 0) : p.questions[0].marks * (p.choose ?? 0)
        let score = 0
        qs.forEach((qi) => {
          const q = p.questions[qi]
          const got = questionScore(q, marks[key(pi, qi)] ?? 0)
          score += got
          q.lessons.forEach((id) => {
            const l = lessons.get(id) ?? { got: 0, max: 0 }
            l.got += got / q.lessons.length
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
      setResult(a)
    },
    [paper, startedAt, addAttempt],
  )

  // العدّاد: كل ثانية، ولما يوصل للصفر الورقة بتنسلّم
  useEffect(() => {
    if (done) return
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [done])
  useEffect(() => {
    if (!done && left === 0) finish(earned, chosen)
  }, [left, done, earned, chosen, finish])

  const step = queue[pos]
  const record = useCallback(
    (ok: boolean, mark: number, gained = 0) => {
      const add = ok ? mark : gained
      if (!add || !step) return
      const k = key(part, step.qi)
      setEarned((e) => ({ ...e, [k]: (e[k] ?? 0) + add }))
    },
    [part, step],
  )
  const examCtx = useMemo(() => ({ record, scoring: true, exam: true }), [record])

  const next = () => {
    setPartial(0)
    if (pos + 1 < queue.length) return setPos(pos + 1)
    setPos(0)
    if (part + 1 < paper.parts.length) setPart(part + 1)
    else finish(earned, chosen)
  }

  // ── المراجعة: السؤال من جديد بوضع الدرس (مع الشرح، بلا درجة)
  if (review) return <Review paper={paper} at={review} back={back} onClose={() => setReview(null)} />

  // ── النتيجة
  if (done && result) return <Result paper={paper} result={result} chosen={chosen} earned={earned} onReview={setReview} onBack={() => navigate(back, { replace: true })} backLabel={backLabel} again={again} />

  const choosing = cur.choose !== undefined && !chosen[part]
  const progress = (part + (choosing ? 0 : (pos + partial) / Math.max(queue.length, 1))) / paper.parts.length

  return (
    <RunShell progress={progress} count={fmt(left)} closeTo={back}>
      {choosing ? (
        <Choose key={part} title={cur.title} questions={cur.questions} n={cur.choose!} onStart={(qs) => setChosen((c) => ({ ...c, [part]: qs }))} />
      ) : (
        step && (
          <RulesContext.Provider value={LESSONS[cur.questions[step.qi].lessons[0]]?.rules ?? null}>
            <AnswerContext.Provider value={examCtx}>
              <SectionLine
                title={cur.questions[step.qi].title}
                page={String(step.item.page)}
                extra={<p className="truncate text-xs text-ink-3">{cur.questions[step.qi].from ?? paper.label}</p>}
              />
              <ItemView key={`${part}:${pos}`} item={step.item} onDone={next} onProgress={setPartial} />
            </AnswerContext.Provider>
          </RulesContext.Provider>
        )
      )}
    </RunShell>
  )
}

/** «اختر N من M»: بطاقات الأسئلة، وزر البدء بيشتغل لما يكمل العدد */
function Choose({ title, questions, n, onStart }: { title: string; questions: PaperQ[]; n: number; onStart: (qs: number[]) => void }) {
  const t = useT()
  const [sel, setSel] = useState<number[]>([])
  const toggle = (i: number) => setSel((s) => (s.includes(i) ? s.filter((x) => x !== i) : s.length < n ? [...s, i] : s))
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex-1 overflow-y-auto px-5 pt-3 pb-5">
        <p className="text-[15px] leading-7 font-black">{title}</p>
        <p className="mt-1 text-sm text-ink-3">{t('exam.chooseHint', { n, m: questions.length })}</p>
        <ul className="mt-4 flex flex-col gap-2.5">
          {questions.map((q, i) => {
            const on = sel.includes(i)
            return (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  className={cn(
                    'flex w-full items-start gap-3 rounded-2xl border-2 p-3 text-start transition active:scale-[0.99]',
                    on ? 'border-primary bg-primary/8' : 'border-rule bg-surface',
                  )}
                >
                  <span className={cn('mt-0.5 grid size-6 shrink-0 place-items-center rounded-lg border-2', on ? 'border-primary bg-primary text-white' : 'border-rule')}>
                    {on && <IconRenderer name="tick_outlined" width={14} height={14} />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="font-black">{q.title}</span>
                      <span className="shrink-0 text-xs font-bold text-ink-3">{t('exam.marks', { n: q.marks })}</span>
                    </span>
                    <span className="mt-1 line-clamp-2 block text-sm text-ink-2">
                      <MathText text={preview(q.items[0])} />
                    </span>
                    {q.from && <span className="mt-1 block text-[11px] text-ink-3">{q.from}</span>}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
      <div className="shrink-0 px-5 pt-1 pb-[calc(env(safe-area-inset-bottom)+12px)]">
        <button
          type="button"
          disabled={sel.length !== n}
          onClick={() => onStart([...sel].sort((a, b) => a - b))}
          className="h-12 w-full rounded-2xl bg-primary text-[16px] font-black text-white shadow-[0_3px_0_rgb(0_0_0/0.15)] transition active:translate-y-0.5 disabled:bg-sheet-card disabled:text-ink-3 disabled:shadow-none"
        >
          {sel.length === n ? t('exam.startPart') : t('exam.chosen', { k: sel.length, n })}
        </button>
      </div>
    </div>
  )
}

/** النتيجة: الدرجة من 600، كل جزء، وكل سؤال بدرجته (الكبس = مراجعة) */
function Result({
  paper,
  result,
  chosen,
  earned,
  onReview,
  onBack,
  backLabel,
  again,
}: {
  paper: Paper
  result: Attempt
  chosen: Record<number, number[]>
  earned: Record<string, number>
  onReview: (at: { pi: number; qi: number }) => void
  onBack: () => void
  backLabel?: string
  again?: { label: string; go: () => void }
}) {
  const t = useT()
  const pct = result.total / result.max
  return (
    <div className="flex h-dvh flex-col bg-cream text-ink">
      <div className="flex-1 overflow-y-auto px-5 pt-[calc(env(safe-area-inset-top)+20px)] pb-6">
        <p className="text-center text-sm font-bold text-ink-3">{paper.label}</p>
        <p className="mt-2 text-center text-6xl font-black tabular-nums" dir="ltr">
          {result.total}
          <span className="text-2xl text-ink-3"> / {result.max}</span>
        </p>
        <p className="mt-2 text-center text-sm font-bold text-ink-2">
          {t(pct >= 0.9 ? 'lesson.cheerTop' : pct >= 0.7 ? 'lesson.cheerGood' : 'lesson.cheerKeep')} · {fmt(result.seconds)}
        </p>

        {paper.parts.map((p, pi) => {
          const qs = p.choose ? (chosen[pi] ?? []) : p.questions.map((_, i) => i)
          const r = result.parts[pi]
          return (
            <section key={pi} className="mt-6">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="line-clamp-1 text-[15px] font-black">{p.title.split(':')[0]}</h3>
                <span className="shrink-0 text-sm font-black tabular-nums">
                  {r.score}/{r.max}
                </span>
              </div>
              {qs.length === 0 ? (
                <p className="mt-2 text-sm text-ink-3">{t('exam.notReached')}</p>
              ) : (
                <ul className="mt-2 flex flex-col gap-2">
                  {qs.map((qi) => {
                    const q = p.questions[qi]
                    const raw = earned[key(pi, qi)] ?? 0
                    const got = questionScore(q, raw)
                    const full = raw >= qMax(q)
                    return (
                      <li key={qi}>
                        <button
                          type="button"
                          onClick={() => onReview({ pi, qi })}
                          className="flex w-full items-center gap-3 rounded-2xl bg-sheet-card p-3 text-start active:scale-[0.99]"
                        >
                          <span className={cn('grid size-8 shrink-0 place-items-center rounded-xl text-white', full ? 'bg-[#3f9a30]' : got > 0 ? 'bg-[#c9851a]' : 'bg-[#b8361d]')}>
                            <IconRenderer name={full ? 'tick_outlined' : 'magic_outlined'} width={18} height={18} />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block font-black">{q.title}</span>
                            <span className="block truncate text-xs text-ink-3">{q.lessons.map((id) => LESSONS[id]?.title).filter(Boolean).join(' · ')}</span>
                          </span>
                          <span className="shrink-0 text-sm font-black tabular-nums">
                            {got}/{q.marks}
                          </span>
                        </button>
                      </li>
                    )
                  })}
                </ul>
              )}
            </section>
          )
        })}
        <p className="mt-4 text-center text-xs text-ink-3">{t('exam.reviewHint')}</p>
      </div>
      <div className="flex shrink-0 flex-col gap-2 px-5 pt-2 pb-[calc(env(safe-area-inset-bottom)+12px)]">
        {again && (
          <button type="button" onClick={again.go} className="h-12 w-full rounded-2xl bg-primary text-[16px] font-black text-white shadow-[0_3px_0_rgb(0_0_0/0.15)] active:translate-y-0.5">
            {again.label}
          </button>
        )}
        <button
          type="button"
          onClick={onBack}
          className={again ? 'h-12 w-full rounded-2xl border-2 border-ink/15 text-[16px] font-black text-ink' : 'h-12 w-full rounded-2xl bg-primary text-[16px] font-black text-white shadow-[0_3px_0_rgb(0_0_0/0.15)] active:translate-y-0.5'}
        >
          {backLabel ?? t('exam.backToExams')}
        </button>
      </div>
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
          <SectionLine title={q.title} page={String(item.page)} extra={<p className="truncate text-xs text-ink-3">{q.from ?? paper.label}</p>} />
          <ItemView
            key={i}
            item={item}
            onDone={() => {
              setPartial(0)
              setI(i + 1)
            }}
            onProgress={setPartial}
          />
        </RunShell>
      </AnswerContext.Provider>
    </RulesContext.Provider>
  )
}
