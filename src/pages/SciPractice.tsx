import { Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { useState } from 'react'
import PageHeader from '@/layout/PageHeader'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { useCanOpenLesson, useOwned } from '@/module/home/store'
import ExamQuestionCard from '@/module/lesson/components/ExamQuestionCard'
import SectionRun from '@/module/lesson/components/SectionRun'
import { LESSONS } from '@/module/lesson/content'
import { ORDINAL } from '@/module/lesson/content/science/exam-questions'
import { paperSubject, type PaperSubject } from '@/module/lesson/paper-subjects'
import { mixForVisit, questionEntries, scopeLessons, type Entry } from '@/module/lesson/practice'
import SubscribeStrip from '@/module/subscribe/SubscribeStrip'
import { useSubscribeSheet } from '@/module/subscribe/store'

// تدريب مواد ورقة الفحص (العلوم: الأسئلة الثمانية، التربية الدينية: أجزاء الأسئلة الخمسة):
//   /subject/:sid/practice?units=1,2     النطاق (الكتاب كله أو وحدة أو أكتر) وبطاقات الأسئلة
//   /subject/:sid/practice/:q?units=1,2  كل بنود السؤال من هالوحدات بترتيب الكتاب (بشاشة كاملة)
// قبل الاشتراك: بنود الدرس المجاني بس، والسؤال اللي ما إله بنود مجانية بيفتح لوحة الاشتراك.

/** الوحدات من الرابط (?units=1,2)؛ فاضية = الكتاب كله */
const unitsOf = (ps: PaperSubject, p: URLSearchParams) =>
  (p.get('units') ?? '')
    .split(',')
    .map(Number)
    .filter((n) => ps.units.some((u) => u.n === n))

const scopeQuery = (units: number[]) => (units.length ? `?units=${[...units].sort((a, b) => a - b).join(',')}` : '')

export default function SciPractice() {
  const { sid } = useParams()
  const ps = paperSubject(sid)
  if (!ps) return <Navigate to="/home" replace />
  return <Practice key={ps.id} ps={ps} />
}

function Practice({ ps }: { ps: PaperSubject }) {
  const t = useT()
  const [params, setParams] = useSearchParams()
  const units = unitsOf(ps, params)
  const owned = useOwned().includes(ps.id)
  const canOpen = useCanOpenLesson()
  const showSubscribe = useSubscribeSheet((s) => s.show)
  const all = scopeLessons(ps, units)
  const open = all.filter(canOpen)

  const toggle = (n: number) => {
    const next = units.includes(n) ? units.filter((u) => u !== n) : [...units, n]
    setParams(next.length ? { units: [...next].sort((a, b) => a - b).join(',') } : {}, { replace: true })
  }
  const chip = (on: boolean) =>
    cn('h-10 shrink-0 rounded-full px-4 text-sm font-black transition active:scale-95', on ? 'bg-primary text-primary-foreground shadow-[0_3px_0_rgb(0_0_0/0.15)]' : 'bg-sheet-card text-ink-2 ring-1 ring-rule')

  return (
    <main className="pb-[calc(env(safe-area-inset-bottom)+7.5rem)]">
      <PageHeader title={t('sciExam.practiceTitle')} />
      <section className="px-4 pt-4">
        {!owned && <SubscribeStrip subject={ps.id} />}
        <h3 className="text-[15px] font-black">{t('sciExam.scope')}</h3>
        <div className="mt-2 flex flex-wrap gap-2">
          <button type="button" aria-pressed={!units.length} onClick={() => setParams({}, { replace: true })} className={chip(!units.length)}>
            {t('sciExam.wholeBook')}
          </button>
          {ps.units.map((u) => (
            <button key={u.n} type="button" aria-pressed={units.includes(u.n)} onClick={() => toggle(u.n)} className={chip(units.includes(u.n))}>
              {t('sciExam.unitN', { n: u.n })}
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs text-ink-3">
          {units.length ? units.map((n) => ps.units.find((u) => u.n === n)?.title).join('، ') : t(`${ps.tk}.practiceText`)}
        </p>
        {!owned && <p className="mt-1 text-xs font-bold text-primary">{t('sciExam.freeOnly')}</p>}
      </section>

      <h3 className="px-4 pt-6 text-lg font-black">{t('sciExam.questionsTitle')}</h3>
      <p className="px-4 pt-0.5 text-sm text-ink-3">{t('sciExam.questionsHint')}</p>
      <ol className="flex flex-col gap-3 px-4 pt-3">
        {ps.questions.map((q) => {
          const count = questionEntries(ps, q.n, all).length
          const openCount = questionEntries(ps, q.n, open).length
          return (
            <li key={q.n}>
              <ExamQuestionCard
                q={q}
                count={count}
                to={`/subject/${ps.id}/practice/${q.n}${scopeQuery(units)}`}
                locked={openCount === 0}
                onClick={() => showSubscribe({ subjects: [ps.id] })}
              />
            </li>
          )
        })}
      </ol>
    </main>
  )
}

export function SciPracticeRun() {
  const { sid } = useParams()
  const ps = paperSubject(sid)
  if (!ps) return <Navigate to="/home" replace />
  return <PracticeRun key={ps.id} ps={ps} />
}

function PracticeRun({ ps }: { ps: PaperSubject }) {
  const t = useT()
  const navigate = useNavigate()
  const { q: qParam } = useParams()
  const [params] = useSearchParams()
  const canOpen = useCanOpenLesson()
  const units = unitsOf(ps, params)
  const back = `/subject/${ps.id}/practice${scopeQuery(units)}`
  const q = ps.questions.find((x) => String(x.n) === qParam)
  // البنود مرة وحدة بالزيارة: «اختر» مخلوط، والباقي بترتيب الكتاب
  const [entries] = useState<Entry[]>(() => (q ? mixForVisit(ps, questionEntries(ps, q.n, scopeLessons(ps, units).filter(canOpen)), q.n) : []))
  if (!q || !entries.length) return <Navigate to={back} replace />
  return (
    <SectionRun
      entries={entries}
      title={q.label ?? t('sciExam.qN', { ord: ORDINAL[(q.qn ?? q.n) - 1] })}
      extra={(e) => <p className="truncate text-xs font-bold text-ink-3">{LESSONS[e.ref.lessonId].title} · {q.title}</p>}
      closeTo={back}
      onBack={() => navigate(back, { replace: true })}
    />
  )
}
