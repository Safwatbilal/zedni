import { useCallback, useMemo, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { useT } from '@/lib/i18n'
import { questionsFor } from '@/module/exam/papers'
import { useCanOpenLesson } from '@/module/home/store'
import ItemView, { RunShell, SectionLine } from '@/module/lesson/components/ItemView'
import { AnswerContext, RulesContext } from '@/module/lesson/components/rules-context'
import SectionDone from '@/module/lesson/components/SectionDone'
import { LESSONS } from '@/module/lesson/content'
import { itemMarks } from '@/module/lesson/types'

// /lesson/:id/exams — «أسئلة الدورات على هذا الدرس»: كل سؤال بالدورات الكاملة بيختبر الدرس، ورا بعض، بوضع التدريب (مع الشرح).
// ما في نسخ للمحتوى: الأسئلة نفسها من papers/.
export default function LessonExams() {
  const { id } = useParams()
  const canOpen = useCanOpenLesson()
  const lesson = id ? LESSONS[id] : undefined
  if (!lesson || !canOpen(lesson.id)) return <Navigate to="/home" replace />
  return <Run lessonId={lesson.id} />
}

function Run({ lessonId }: { lessonId: string }) {
  const t = useT()
  const navigate = useNavigate()
  const lesson = LESSONS[lessonId]
  // بنود كل الأسئلة بصف واحد، ومع كل بند سؤاله
  const steps = useMemo(() => questionsFor(lessonId).flatMap(({ paper, q }) => q.items.map((item) => ({ paper, q, item }))), [lessonId])
  const max = useMemo(() => steps.reduce((s, x) => s + itemMarks(x.item), 0), [steps])
  const [index, setIndex] = useState(0)
  const [partial, setPartial] = useState(0)
  const [score, setScore] = useState(0)
  const [right, setRight] = useState(0)
  const [startedAt] = useState(() => Date.now())
  const record = useCallback((ok: boolean, mark: number, gained = 0) => (ok || gained > 0) && setScore((s) => s + (ok ? mark : gained)), [])
  const ctx = useMemo(() => ({ record, scoring: true }), [record])

  if (!steps.length) return <Navigate to={`/lesson/${lessonId}`} replace />
  const done = index >= steps.length
  const cur = steps[Math.min(index, steps.length - 1)]

  return (
    <RulesContext.Provider value={lesson.rules}>
      <AnswerContext.Provider value={ctx}>
        <RunShell progress={done ? 1 : (index + partial) / steps.length} count={done ? undefined : `${index + 1}/${steps.length}`} closeTo={`/lesson/${lessonId}`}>
          {done ? (
            <SectionDone
              title={t('lesson.examsTitle')}
              score={score}
              max={max}
              right={right}
              seconds={Math.round((Date.now() - startedAt) / 1000)}
              onBack={() => navigate(`/lesson/${lessonId}`, { replace: true })}
            />
          ) : (
            <>
              <SectionLine title={`${cur.paper.label} · ${cur.q.title}`} page={String(cur.item.page)} extra={<p className="truncate text-xs text-ink-3">{lesson.title}</p>} />
              <ItemView
                key={index}
                item={cur.item}
                onDone={(perfect) => {
                  if (perfect) setRight((r) => r + 1)
                  setPartial(0)
                  setIndex((i) => i + 1)
                }}
                onProgress={setPartial}
              />
            </>
          )}
        </RunShell>
      </AnswerContext.Provider>
    </RulesContext.Provider>
  )
}
