import { Link, Navigate, useParams } from 'react-router-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import type { iconName } from '@/assets/icons/iconRenderer/types'
import PageHeader from '@/layout/PageHeader'
import { useT } from '@/lib/i18n'
import { subjectOfLesson } from '@/module/home/data'
import { paperOfLesson } from '@/module/lesson/paper-subjects'
import { visitCount } from '@/module/lesson/practice'
import { useCanOpenLesson } from '@/module/home/store'
import ExamQuestionCard, { QuestionGroups } from '@/module/lesson/components/ExamQuestionCard'
import { noMarksLesson } from '@/module/lesson/components/rules-context'
import MistakesCard from '@/module/lesson/components/MistakesCard'
import { MATH_QUESTIONS } from '@/module/lesson/content/math-exam'
import MathText from '@/module/lesson/components/MathText'
import { useState } from 'react'
import { LESSONS } from '@/module/lesson/content'
import { sortedMistakes, useMistakes } from '@/module/lesson/mistakes'
import { questionsFor } from '@/module/exam/papers'
import { sectionKey, useProgress } from '@/module/lesson/progress'
import type { Item } from '@/module/lesson/types'
import ContentGatePage from '@/module/content/ContentGate'
import { useSubjectContent } from '@/module/content/store'
import { masteredCount, useQStates } from '@/module/progress/states'

export const KIND_ICON: Record<Item['kind'], iconName> = {
  mcq: 'bullet_points_outlined',
  tf: 'tick_outlined',
  complete: 'blank_outlined',
  exercise: 'edit_outlined',
  plot: 'grid_view_outlined',
  pick: 'cursor_outlined',
  interval: 'number_line_outlined',
  tree: 'tree_outlined',
  recall: 'comments_outlined',
  label: 'label_with_text_outlined',
  compare: 'column_outlined_two_column',
  order: 're_order_outlined',
  map: 'three_ways_outlined',
  case: 'mindset_outlined',
  recite: 'comments_outlined',
}

// /lesson/:id — صفحة الدرس: أقسامه بترتيب الكتاب، وكل قسم بيتفتح لحاله (/lesson/:id/:section)
export default function Lesson() {
  const t = useT()
  const { id } = useParams()
  const canOpen = useCanOpenLesson()
  const sections = useProgress((s) => s.sections)
  const mistakes = useMistakes((s) => s.items)
  const qstates = useQStates((s) => s.items)
  const sub = id ? subjectOfLesson(id) : undefined
  const content = useSubjectContent(sub)
  const lesson = id ? LESSONS[id] : undefined
  // A backend subject not here yet (loading online, or offline and not downloaded)
  if (!lesson && sub && content !== 'none' && content !== 'ready') return <ContentGatePage subject={sub} state={content} skeleton="questions" />
  if (!lesson) return <Navigate to="/home" replace />
  // قبل الاشتراك: الدرس المجاني بس، والباقي بيرجّع لتعريف المادة
  if (!canOpen(lesson.id)) return <Navigate to={`/subject/${subjectOfLesson(lesson.id)}`} replace />
  const lessonMistakes = sortedMistakes(mistakes, lesson.id).length
  const ps = paperOfLesson(lesson.id)
  const examQs = questionsFor(lesson.id)
  const examYears = [...new Set(examQs.map((x) => x.paper.year))]

  return (
    <main className="pb-[calc(env(safe-area-inset-bottom)+7.5rem)] desk:pb-12">
      <PageHeader title={t('lesson.header')} heading={lesson.title} />
      {lessonMistakes > 0 && (
        <MistakesCard title={t('mistakes.lessonTitle')} count={lessonMistakes} to={`/mistakes/run?lesson=${lesson.id}`} cta={t('mistakes.fixIt')} compact />
      )}
      {ps ? (
        // العلوم والتربية الدينية: كل قسم سؤال (أو جزء سؤال) من ورقة الفحص بترتيبها
        <>
          <h3 className="px-4 pt-5 text-lg font-black">{t('sciExam.sectionsTitle')}</h3>
          <p className="px-4 pt-0.5 text-sm text-ink-3">{t(ps.tk === 'sciExam' ? 'sciExam.sectionsHint' : `${ps.tk}.sectionsHint`)}</p>
          <QuestionGroups
            rows={lesson.sections.flatMap((s, i) => {
              const q = ps.questions.find((x) => x.n === ps.sectionQuestion(s))
              return q ? [{ s, i, q }] : []
            })}
            question={(r) => r.q}
            render={({ s, i, q }, sub) => (
              <ExamQuestionCard q={q} sub={sub} noMarks={noMarksLesson(lesson.id)} count={visitCount(s.items)} mastered={{ n: masteredCount(s.items, qstates), of: s.items.length }} score={sections[sectionKey(lesson.id, i)]} to={`/lesson/${lesson.id}/${i}`} />
            )}
          />
        </>
      ) : (
        // الرياضيات: «تعلّم» (القاعدة من الكتاب) بكرت، وتحته أقسام ورقة الامتحان بترتيبها
        <>
          <RulesCard rules={lesson.rules} />
          <h3 className="px-4 pt-5 text-lg font-black">{t('mathExam.sectionsTitle')}</h3>
          <p className="px-4 pt-0.5 text-sm text-ink-3">{t('mathExam.sectionsHint')}</p>
          <ol className="flex flex-col gap-3 px-4 pt-3">
            {lesson.sections.map((s, i) => {
              const q = MATH_QUESTIONS.find((x) => x.n === s.q)
              if (!q) return null
              return (
                <li key={s.title}>
                  <ExamQuestionCard q={q} noMarks={noMarksLesson(lesson.id)} label={q.label} count={s.items.length} score={sections[sectionKey(lesson.id, i)]} to={`/lesson/${lesson.id}/${i}`} />
                </li>
              )
            })}
          </ol>
        </>
      )}

      {/* أسئلة الدورات الكاملة اللي بتختبر هالدرس، من papers/ مباشرة */}
      {examQs.length > 0 && (
        <Link
          to={`/lesson/${lesson.id}/exams`}
          className="mx-4 mt-5 flex items-center gap-3 rounded-2xl bg-soft p-4 text-ink shadow-sheet-card active:scale-[0.98]"
        >
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-soft ring-1 ring-soft-edge text-primary">
            <IconRenderer name="certificate_outlined" width={24} height={24} />
          </span>
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block text-[16px] font-black">{t('lesson.examsTitle')}</span>
            <span className="mt-1 block text-[13px] text-ink-2">
              {t('lesson.examsHint', { n: examQs.length, from: String(Math.min(...examYears)), to: String(Math.max(...examYears)) })}
            </span>
          </span>
          <IconRenderer name="arrow_left_outlined" width={20} height={20} className="shrink-0 text-primary" />
        </Link>
      )}
    </main>
  )
}

/** «تعلّم»: قاعدة الدرس من الكتاب، مطويّة بكرت فوق أقسام الامتحان (بتنفتح بكبسة) */
function RulesCard({ rules }: { rules: { page: string; lines: string[] } }) {
  const t = useT()
  const [open, setOpen] = useState(false)
  if (!rules.lines.length) return null
  return (
    <section className="mx-4 mt-4 overflow-hidden rounded-2xl bg-soft ring-1 ring-soft-edge">
      <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="flex w-full items-center gap-3 p-3.5 text-start">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-surface text-primary ring-1 ring-soft-edge">
          <IconRenderer name="textbook_outlined" width={22} height={22} />
        </span>
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block text-[16px] font-black">{t('mathExam.rulesTitle')}</span>
          {/* حالياً بلا أرقام صفحات:
          <span className="mt-1 block text-[13px] text-ink-3">{t('mathExam.rulesHint', { page: rules.page })}</span> */}
        </span>
        <IconRenderer name={open ? 'arrow_up_outlined' : 'arrow_down_outlined'} width={18} height={18} className="shrink-0 text-primary" />
      </button>
      {open && (
        <ul className="flex flex-col gap-2 border-t border-soft-edge bg-surface/60 px-4 py-3">
          {rules.lines.map((l) => (
            <li key={l} className="flex gap-2 text-[14.5px] leading-7 text-ink-2">
              <span aria-hidden className="mt-3 size-1.5 shrink-0 rounded-full bg-primary" />
              <MathText text={l} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
