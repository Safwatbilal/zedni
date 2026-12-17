import { ScopeButton, ScopeSheet } from '@/module/lesson/components/ScopePicker'
import { Navigate, useParams, useSearchParams } from 'react-router-dom'
import { useState } from 'react'
import PageHeader from '@/layout/PageHeader'
import { useT } from '@/lib/i18n'
import { useCanOpenLesson, useOwned } from '@/module/home/store'
import ExamQuestionCard, { QuestionGroups } from '@/module/lesson/components/ExamQuestionCard'
import PaperPartRun from '@/module/lesson/components/PaperPartRun'
import { ORDINAL } from '@/module/lesson/content/science/exam-questions'
import { paperSubject, type PaperSubject } from '@/module/lesson/paper-subjects'
import { mixForVisit, questionEntries, scopeLessons, visitCount, type Entry } from '@/module/lesson/practice'
import SubscribeStrip from '@/module/subscribe/SubscribeStrip'
import ContentGatePage from '@/module/content/ContentGate'
import { useSubjectContent } from '@/module/content/store'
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
  const content = useSubjectContent(sid)
  const owned = useOwned()
  if (!ps) return <Navigate to="/home" replace />
  // «تدرّب وامتحن نفسك» is for subscribers only (2026-12-16)
  if (!owned.includes(ps.id)) return <Navigate to={`/subject/${ps.id}`} replace />
  if (content !== 'none' && content !== 'ready') return <ContentGatePage subject={ps.id} state={content} skeleton="questions" />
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

  const [scopeOpen, setScopeOpen] = useState(false)
  const setUnits = (next: number[]) => setParams(next.length && next.length < ps.units.length ? { units: [...next].sort((a, b) => a - b).join(',') } : {}, { replace: true })
  return (
    <main className="pb-[calc(env(safe-area-inset-bottom)+7.5rem)] desk:pb-12">
      <PageHeader title={t('sciExam.practiceHeader')} />
      <section className="px-4 pt-4">
        {!owned && <SubscribeStrip subject={ps.id} />}
        {/* «من أين الأسئلة؟»: زر واحد بشكل زر تبديل الصف، والوحدات بلوحة من تحت */}
        <ScopeButton
          open={scopeOpen}
          onClick={() => setScopeOpen(true)}
          label={!units.length ? t('sciExam.wholeBook') : units.length === 1 ? t('sciExam.unitN', { n: units[0] }) : t('sciExam.unitsCount', { n: units.length })}
        />
        <ScopeSheet
          open={scopeOpen}
          onClose={() => setScopeOpen(false)}
          allLabel={t('sciExam.wholeBook')}
          groups={[{ units: ps.units.map((u) => ({ key: String(u.n), label: t('sciExam.unitN', { n: u.n }), sub: u.title })) }]}
          value={units.map(String)}
          onApply={(keys) => setUnits(keys.map(Number))}
        />
        {!owned && <p className="mt-2 text-xs font-bold text-primary">{t('sciExam.freeOnly')}</p>}
      </section>

      <h3 className="px-4 pt-6 text-lg font-black">{t('sciExam.questionsTitle')}</h3>
      <p className="px-4 pt-0.5 text-sm text-ink-3">{t('sciExam.questionsHint')}</p>
      <QuestionGroups
        rows={ps.questions}
        question={(q) => q}
        render={(q, sub) => (
          <ExamQuestionCard
            q={q}
            sub={sub}
            count={visitCount(questionEntries(ps, q.n, all).map((e) => e.item))}
            to={`/subject/${ps.id}/practice/${q.n}${scopeQuery(units)}`}
            locked={questionEntries(ps, q.n, open).length === 0}
            onClick={() => showSubscribe({ subjects: [ps.id] })}
          />
        )}
      />
    </main>
  )
}

export function SciPracticeRun() {
  const { sid } = useParams()
  const ps = paperSubject(sid)
  const content = useSubjectContent(sid)
  const owned = useOwned()
  if (!ps) return <Navigate to="/home" replace />
  if (!owned.includes(ps.id)) return <Navigate to={`/subject/${ps.id}`} replace />
  if (content !== 'none' && content !== 'ready') return <ContentGatePage subject={ps.id} state={content} skeleton="run" />
  return <PracticeRun key={ps.id} ps={ps} />
}

function PracticeRun({ ps }: { ps: PaperSubject }) {
  const t = useT()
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
    <PaperPartRun
      q={q}
      kicker={q.label ?? t('sciExam.qN', { ord: ORDINAL[(q.qn ?? q.n) - 1] })}
      entries={entries}
      label={!units.length ? t('sciExam.wholeBook') : units.length === 1 ? t('sciExam.unitN', { n: units[0] }) : t('sciExam.unitsCount', { n: units.length })}
      closeTo={back}
      // The whole book = every unit
      record={{ subjectId: ps.id, units: units.length ? units : ps.units.map((u) => u.n) }}
    />
  )
}
