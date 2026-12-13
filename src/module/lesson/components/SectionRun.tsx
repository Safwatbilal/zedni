import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { LESSONS } from '../content'
import { useMistakes } from '../mistakes'
import type { Entry } from '../practice'
import { itemMarks } from '../types'
import ItemView, { RunShell, SectionLine } from './ItemView'
import { AnswerContext, RulesContext } from './rules-context'
import SectionDone from './SectionDone'
import { Countdown, SectionIntro, type IntroInfo } from './SectionIntro'

/**
 * مشغّل بنود متل الامتحان، مرة وحدة: كل بند بدرجته (والجزئي بينحسب)، والغلط بينحفظ بالأخطاء بمكانه الأصلي (entry.ref).
 * بيستعمله قسم الدرس وتدريب أسئلة الفحص. «تعلّم» البند من درسه.
 */
export default function SectionRun({
  entries,
  title,
  page,
  extra,
  closeTo,
  onFinish,
  next,
  onBack,
  intro,
  limit,
}: {
  entries: Entry[]
  title: string
  /** صفحة الكتاب؛ بلاها صفحة البند الحالي */
  page?: string
  /** سطر تحت العنوان (متل نص سؤال الفحص) */
  extra?: (e: Entry) => ReactNode
  closeTo: string
  onFinish?: (score: number, max: number) => void
  next?: { label: string; go: () => void }
  onBack: () => void
  /** شاشة قبل البدء: شو هالقسم بالامتحان وكيف بتجاوب */
  intro?: IntroInfo
  /** وقت الامتحان لهالقسم (ثواني): مؤقت تنازلي بالهيدر */
  limit?: number
}) {
  const { add, remove } = useMistakes()
  const total = entries.length
  const [index, setIndex] = useState(0)
  const [partial, setPartial] = useState(0)
  const max = useMemo(() => entries.reduce((n, e) => n + itemMarks(e.item), 0), [entries])
  const [answers, setAnswers] = useState({ right: 0, score: 0 })
  // مع شاشة الشرح: الوقت بيبلش بـ «ابدأ»
  const [startedAt, setStartedAt] = useState(() => (intro ? 0 : Date.now()))
  const [endedAt, setEndedAt] = useState(0)

  const record = useCallback((ok: boolean, mark: number, gained = 0) => {
    if (ok) setAnswers((a) => ({ right: a.right + 1, score: a.score + mark }))
    else if (gained > 0) setAnswers((a) => ({ ...a, score: a.score + gained }))
  }, [])
  const answerCtx = useMemo(() => ({ record, scoring: true }), [record])

  const done = index >= total
  const cur = entries[index]

  const finishItem = (perfect: boolean) => {
    if (perfect) remove(cur.ref)
    else add(cur.ref)
    setPartial(0)
    if (index + 1 >= total) {
      setEndedAt(Date.now())
      onFinish?.(answers.score, max)
    }
    setIndex((i) => i + 1)
  }

  return (
    <AnswerContext.Provider value={answerCtx}>
      <RunShell
        progress={done ? 1 : (index + partial) / total}
        count={done || !startedAt ? undefined : `${index + 1}/${total}`}
        aside={limit && startedAt && !done ? <Countdown startedAt={startedAt} limit={limit} /> : undefined}
        closeTo={closeTo}
      >
        {!startedAt && intro ? (
          <SectionIntro info={intro} count={total} marks={max} limit={limit} onStart={() => setStartedAt(Date.now())} />
        ) : done ? (
          <SectionDone
            title={title}
            score={answers.score}
            max={max}
            right={answers.right}
            seconds={Math.round(((endedAt || Date.now()) - startedAt) / 1000)}
            limit={limit}
            next={next}
            onBack={onBack}
          />
        ) : (
          <RulesContext.Provider value={LESSONS[cur.ref.lessonId]?.rules ?? null}>
            <SectionLine title={title} page={page ?? String(cur.item.page)} extra={extra?.(cur)} />
            <ItemView key={index} item={cur.item} onDone={finishItem} onProgress={setPartial} />
          </RulesContext.Provider>
        )}
      </RunShell>
    </AnswerContext.Provider>
  )
}
