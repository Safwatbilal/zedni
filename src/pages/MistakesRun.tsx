import { useCallback, useMemo, useState } from 'react'
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { useT } from '@/lib/i18n'
import ItemView, { RunShell, SectionLine } from '@/module/lesson/components/ItemView'
import { AnswerContext, RulesContext } from '@/module/lesson/components/rules-context'
import SectionDone from '@/module/lesson/components/SectionDone'
import { LESSONS } from '@/module/lesson/content'
import { sortedMistakes, useMistakes } from '@/module/lesson/mistakes'

// /mistakes/run?lesson=… — تصحيح الأخطاء: البنود اللي غلط فيها الطالب، مرة وحدة.
// اللي بينحل صح بينشال من الأخطاء، والباقي بيضل لمرة جاية. بلا درجات (الدرجة للمحاولة الأولى بس).
export default function MistakesRun() {
  const t = useT()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const lessonId = params.get('lesson') ?? undefined
  const back = lessonId ? `/lesson/${lessonId}` : '/mistakes'
  const remove = useMistakes((s) => s.remove)
  // نسخة ثابتة من الأخطاء وقت الفتح، كرمال ما تتغيّر القائمة وهو عم يحل
  const [refs] = useState(() => sortedMistakes(useMistakes.getState().items, lessonId).filter((r) => LESSONS[r.lessonId]?.sections[r.si]?.items[r.ii]))
  const [index, setIndex] = useState(0)
  const [partial, setPartial] = useState(0)
  const [fixed, setFixed] = useState(0)
  const [startedAt] = useState(() => Date.now())
  const [endedAt, setEndedAt] = useState(0)
  const record = useCallback(() => {}, [])
  const answerCtx = useMemo(() => ({ record, scoring: false }), [record])

  if (!refs.length) return <Navigate to={back} replace />
  const done = index >= refs.length
  const ref = refs[index]
  const lesson = ref && LESSONS[ref.lessonId]
  const sec = ref && lesson.sections[ref.si]

  const finishItem = (perfect: boolean) => {
    if (perfect) {
      remove(ref)
      setFixed((n) => n + 1)
    }
    setPartial(0)
    if (index + 1 >= refs.length) setEndedAt(Date.now())
    setIndex((i) => i + 1)
  }

  return (
    <AnswerContext.Provider value={answerCtx}>
      <RunShell progress={done ? 1 : (index + partial) / refs.length} count={done ? undefined : `${index + 1}/${refs.length}`} closeTo={back}>
        {done ? (
          <SectionDone
            heading={t('mistakes.doneTitle')}
            title={lessonId ? LESSONS[lessonId].title : t('mistakes.all')}
            scoreLabel={t('mistakes.fixed')}
            score={fixed}
            max={refs.length}
            right={fixed}
            seconds={Math.round(((endedAt || Date.now()) - startedAt) / 1000)}
            onBack={() => navigate(back, { replace: true })}
            backLabel={t(lessonId ? 'lesson.backToLesson' : 'mistakes.backToList')}
          />
        ) : (
          <RulesContext.Provider value={lesson.rules}>
            <SectionLine title={sec.title} page={sec.page} extra={!lessonId && <p className="truncate text-xs text-ink-3">{lesson.title}</p>} />
            <ItemView key={index} item={sec.items[ref.ii]} onDone={finishItem} onProgress={setPartial} />
          </RulesContext.Provider>
        )}
      </RunShell>
    </AnswerContext.Provider>
  )
}
