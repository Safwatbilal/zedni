import { useGoBack } from '@/hooks/use-go-back'
import { useMemo } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { useT } from '@/lib/i18n'
import { questionsFor } from '@/module/exam/papers'
import { useCanOpenLesson } from '@/module/home/store'
import SheetRun from '@/module/lesson/components/SheetRun'
import { LESSONS } from '@/module/lesson/content'
import ContentGatePage from '@/module/content/ContentGate'
import { useSubjectContent } from '@/module/content/store'
import { subjectOfLesson } from '@/module/home/data'
import type { Entry } from '@/module/lesson/practice'

// /lesson/:id/exams — «أسئلة الدورات على هذا الدرس»: كل سؤال بالدورات الكاملة بيختبر الدرس، على الورقة متل «تدرّب»
// (الصح والشرح فوراً). ما في نسخ للمحتوى: الأسئلة نفسها من papers/، وفوق كل سؤال من أي دورة.
export default function LessonExams() {
  const { id } = useParams()
  const canOpen = useCanOpenLesson()
  const sub = id ? subjectOfLesson(id) : undefined
  const content = useSubjectContent(sub)
  const lesson = id ? LESSONS[id] : undefined
  // A backend subject not here yet (loading online, or offline and not downloaded)
  if (!lesson && sub && content !== 'none' && content !== 'ready') return <ContentGatePage subject={sub} state={content} skeleton="questions" />
  if (!lesson || !canOpen(lesson.id)) return <Navigate to="/home" replace />
  return <Run lessonId={lesson.id} />
}

function Run({ lessonId }: { lessonId: string }) {
  const t = useT()
  const goBack = useGoBack()
  const back = `/lesson/${lessonId}`
  // بنود كل الأسئلة بصف واحد، ومع كل بند دورته (بلا مكان بالدرس: ما بتنحفظ بالأخطاء)
  const { entries, notes } = useMemo(() => {
    const steps = questionsFor(lessonId).flatMap(({ paper, q }) => q.items.map((item) => ({ paper, q, item })))
    return {
      entries: steps.map((s): Entry => ({ item: s.item, ref: { lessonId, si: -1, ii: -1 } })),
      notes: steps.map((s) => `${s.paper.label} · ${s.q.title}`),
    }
  }, [lessonId])

  if (!entries.length) return <Navigate to={back} replace />
  return <SheetRun entries={entries} notes={notes} track={false} title={t('lesson.examsShort')} closeTo={back} onBack={() => goBack(back)} />
}
