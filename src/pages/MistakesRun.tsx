import { useGoBack } from '@/hooks/use-go-back'
import { useState } from 'react'
import { Navigate, useSearchParams } from 'react-router-dom'
import { useT } from '@/lib/i18n'
import SheetRun from '@/module/lesson/components/SheetRun'
import { LESSONS } from '@/module/lesson/content'
import { sortedMistakes, useMistakes } from '@/module/lesson/mistakes'
import type { Entry } from '@/module/lesson/practice'
import { subjectOfLesson } from '@/module/home/data'

// /mistakes/run?lesson=… أو ?subject=… — تصحيح الأخطاء على الورقة متل «تدرّب»: البنود اللي غلط فيها الطالب.
// اللي بينحل صح بينشال من الأخطاء، والباقي بيضل لمرة جاية.
export default function MistakesRun() {
  const t = useT()
  const goBack = useGoBack()
  const [params] = useSearchParams()
  const lessonId = params.get('lesson') ?? undefined
  const subject = params.get('subject') ?? undefined
  const back = lessonId ? `/lesson/${lessonId}` : '/mistakes'
  // نسخة ثابتة من الأخطاء وقت الفتح، كرمال ما تتغيّر القائمة وهو عم يحل
  const [state] = useState(() => {
    const refs = sortedMistakes(useMistakes.getState().items, lessonId).filter((r) => LESSONS[r.lessonId]?.sections[r.si]?.items[r.ii] && (!subject || subjectOfLesson(r.lessonId) === subject))
    return {
      entries: refs.map((r): Entry => ({ item: LESSONS[r.lessonId].sections[r.si].items[r.ii], ref: { lessonId: r.lessonId, si: r.si, ii: r.ii } })),
      notes: lessonId ? undefined : refs.map((r) => LESSONS[r.lessonId].title),
    }
  })

  if (!state.entries.length) return <Navigate to={back} replace />
  return (
    <SheetRun
      entries={state.entries}
      notes={state.notes}
      title={subject ? t(`subjects.${subject}` as 'subjects.math') : t('nav.mistakes')}
      closeTo={back}
      onBack={() => goBack(back)}
      doneLabel={{ heading: t('mistakes.doneTitle'), back: t(lessonId ? 'lesson.backToLesson' : 'mistakes.backToList') }}
    />
  )
}
