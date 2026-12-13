import { useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { useT } from '@/lib/i18n'
import { subjectOfLesson } from '@/module/home/data'
import { paperOfLesson } from '@/module/lesson/paper-subjects'
import { useCanOpenLesson } from '@/module/home/store'
import SectionRun from '@/module/lesson/components/SectionRun'
import { LESSONS } from '@/module/lesson/content'
import { ORDINAL } from '@/module/lesson/content/science/exam-questions'
import { MATH_QUESTIONS } from '@/module/lesson/content/math-exam'
import PartRun from '@/module/lesson/components/PartRun'
import { mixForVisit, type Entry } from '@/module/lesson/practice'
import { sectionKey, useProgress } from '@/module/lesson/progress'
import type { LessonContent } from '@/module/lesson/types'

// /lesson/:id/:section — قسم واحد من الدرس بشاشة كاملة، مرة وحدة متل الامتحان.
// الغلط: الإجابة الصح + «أظهر الشرح» (تفاعلي، من الكتاب)، والبند بينحفظ بـ «أخطاء هذا الدرس» (ما بيرجع بآخر القسم).
// النتيجة بالدرجات: كل بند بدرجته.
// العلوم والرياضيات: القسم = سؤال من ورقة الفحص (فوق: «السؤال الأول» وتعليمته)، و«اختر» بينخلط مع كل زيارة.
export default function LessonSection() {
  const { id, section } = useParams()
  const canOpen = useCanOpenLesson()
  const lesson = id ? LESSONS[id] : undefined
  const si = Number(section)
  if (!lesson || !lesson.sections[si]) return <Navigate to="/home" replace />
  // قبل الاشتراك: الدرس المجاني بس، والباقي بيرجّع لتعريف المادة
  if (!canOpen(lesson.id)) return <Navigate to={`/subject/${subjectOfLesson(lesson.id)}`} replace />
  return <Run key={`${lesson.id}-${si}`} lesson={lesson} si={si} />
}

function Run({ lesson, si }: { lesson: LessonContent; si: number }) {
  const t = useT()
  const navigate = useNavigate()
  const save = useProgress((s) => s.save)
  const sec = lesson.sections[si]
  const ps = paperOfLesson(lesson.id)
  const q = ps?.questions.find((x) => x.n === ps.sectionQuestion(sec))
  // الرياضيات: القسم = قسم من ورقة الامتحان («أولاً — السؤال الأول» …)
  const mq = ps ? undefined : MATH_QUESTIONS.find((x) => x.n === sec.q)
  // الترتيب مرة وحدة بالزيارة (ثابت وهو جوّا)، والأخطاء بمكان البند الأصلي
  const [entries] = useState<Entry[]>(() => {
    const es = sec.items.map((item, ii) => ({ item, ref: { lessonId: lesson.id, si, ii } }))
    return ps && q ? mixForVisit(ps, es, q.n) : es
  })
  const hasNext = si + 1 < lesson.sections.length

  // الرياضيات: «نموذج امتحاني» أو «تدريب» بجولات (PartRun)
  if (mq)
    return (
      <PartRun
        n={mq.n}
        entries={sec.items.map((item, ii) => ({ item, ref: { lessonId: lesson.id, si, ii } }))}
        roundKey={`lesson:${lesson.id}:${mq.n}`}
        closeTo={`/lesson/${lesson.id}`}
        label={lesson.title}
        onPass={(score, max) => save(sectionKey(lesson.id, si), { score, max })}
      />
    )

  return (
    <SectionRun
      entries={entries}
      title={q ? (q.label ?? t('sciExam.qN', { ord: ORDINAL[(q.qn ?? q.n) - 1] })) : sec.title}
      page={sec.page}
      extra={q ? () => <p className="truncate text-xs font-bold text-ink-3">{q.title}</p> : undefined}
      closeTo={`/lesson/${lesson.id}`}
      onFinish={(score, max) => save(sectionKey(lesson.id, si), { score, max })}
      next={hasNext ? { label: t('lesson.nextSection', { title: lesson.sections[si + 1].title }), go: () => navigate(`/lesson/${lesson.id}/${si + 1}`, { replace: true }) } : undefined}
      onBack={() => navigate(`/lesson/${lesson.id}`, { replace: true })}
    />
  )
}
