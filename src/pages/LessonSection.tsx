import { useGoBack } from '@/hooks/use-go-back'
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
import SheetRun from '@/module/lesson/components/SheetRun'
import { mixForVisit, shuffleOptions, type Entry } from '@/module/lesson/practice'
import { sectionKey, useProgress } from '@/module/lesson/progress'
import ContentGatePage from '@/module/content/ContentGate'
import { useSubjectContent } from '@/module/content/store'
import type { LessonContent } from '@/module/lesson/types'

const shuffle = <T,>(a: T[]): T[] => {
  const b = [...a]
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[b[i], b[j]] = [b[j], b[i]]
  }
  return b
}

// /lesson/:id/:section — قسم واحد من الدرس بشاشة كاملة، مرة وحدة متل الامتحان.
// الغلط: الإجابة الصح + «أظهر الشرح» (تفاعلي، من الكتاب)، والبند بينحفظ بـ «أخطاء هذا الدرس» (ما بيرجع بآخر القسم).
// النتيجة بالدرجات: كل بند بدرجته.
// العلوم والرياضيات: القسم = سؤال من ورقة الفحص (فوق: «السؤال الأول» وتعليمته)، و«اختر» بينخلط مع كل زيارة.
export default function LessonSection() {
  const { id, section } = useParams()
  const canOpen = useCanOpenLesson()
  const sub = id ? subjectOfLesson(id) : undefined
  const content = useSubjectContent(sub)
  const lesson = id ? LESSONS[id] : undefined
  // A backend subject not here yet (loading online, or offline and not downloaded)
  if (!lesson && sub && content !== 'none' && content !== 'ready') return <ContentGatePage subject={sub} state={content} skeleton="run" />
  const si = Number(section)
  if (!lesson || !lesson.sections[si]) return <Navigate to="/home" replace />
  // قبل الاشتراك: الدرس المجاني بس، والباقي بيرجّع لتعريف المادة
  if (!canOpen(lesson.id)) return <Navigate to={`/subject/${subjectOfLesson(lesson.id)}`} replace />
  return <Run key={`${lesson.id}-${si}`} lesson={lesson} si={si} />
}

function Run({ lesson, si }: { lesson: LessonContent; si: number }) {
  const t = useT()
  const goBack = useGoBack()
  const navigate = useNavigate()
  const save = useProgress((s) => s.save)
  const sec = lesson.sections[si]
  const ps = paperOfLesson(lesson.id)
  const q = ps?.questions.find((x) => x.n === ps.sectionQuestion(sec))
  // الرياضيات: القسم = قسم من ورقة الامتحان («أولاً — السؤال الأول» …)
  const mq = ps ? undefined : MATH_QUESTIONS.find((x) => x.n === sec.q)
  // الترتيب مرة وحدة بالزيارة (ثابت وهو جوّا)، والأخطاء بمكان البند الأصلي
  // «اختر» بالرياضيات مخلوط مع خياراتو، والباقي بترتيب الكتاب
  const [entries] = useState<Entry[]>(() => {
    const es = sec.items.map((item, ii) => ({ item, ref: { lessonId: lesson.id, si, ii } }))
    if (ps && q) return mixForVisit(ps, es, q.n)
    return mq?.n === 1 ? shuffle(es).map((e) => ({ ...e, item: shuffleOptions(e.item) })) : es
  })
  const hasNext = si + 1 < lesson.sections.length
  const next = hasNext ? { label: t('lesson.nextSection'), go: () => navigate(`/lesson/${lesson.id}/${si + 1}`, { replace: true }) } : undefined

  // جوّا الدرس = تدريب بس: كل أسئلة القسم عالورقة مباشرة، بلا جولات وبلا اختيار
  // («امتحن نفسك» من برّا، بصفحة «تدرّب وامتحن نفسك»)
  // العلوم والديانة والفيزياء: بلا سطر التعليمة فوق (متل «الرسمة: ضع المسمّى…»): السؤال نفسو بيقولها. كان extra: q.title
  const head = mq ? { title: mq.label, extra: mq.title } : q ? { title: q.label ?? t('sciExam.qN', { ord: ORDINAL[(q.qn ?? q.n) - 1] }), extra: undefined } : undefined
  if (head)
    return (
      <SheetRun
        entries={entries}
        title={head.title}
        extra={head.extra}
        closeTo={`/lesson/${lesson.id}`}
        onFinish={(score, max) => save(sectionKey(lesson.id, si), { score, max })}
        next={next}
        onBack={() => goBack(`/lesson/${lesson.id}`)}
      />
    )

  return (
    <SectionRun
      entries={entries}
      title={sec.title}
      page={sec.page}
      closeTo={`/lesson/${lesson.id}`}
      onFinish={(score, max) => save(sectionKey(lesson.id, si), { score, max })}
      next={next}
      onBack={() => goBack(`/lesson/${lesson.id}`)}
    />
  )
}
