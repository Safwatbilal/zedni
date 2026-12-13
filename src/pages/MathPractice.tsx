import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import PageHeader from '@/layout/PageHeader'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { MATH_BOOKS, UNIT_LESSONS } from '@/module/home/data'
import { useCanOpenLesson, useOwned } from '@/module/home/store'
import ExamQuestionCard from '@/module/lesson/components/ExamQuestionCard'
import { LESSONS } from '@/module/lesson/content'
import { MATH_QUESTIONS } from '@/module/lesson/content/math-exam'
import PartRun from '@/module/lesson/components/PartRun'
import type { Entry } from '@/module/lesson/practice'
import SubscribeStrip from '@/module/subscribe/SubscribeStrip'
import { useSubscribeSheet } from '@/module/subscribe/store'

// تدريب الرياضيات بأقسام ورقة الامتحان الأربعة (متل تدريب العلوم):
//   /subject/math/practice?units=algebra-1,geometry-3   النطاق (وحدات من الكتابين، فاضي = الكتابان كلهما) وبطاقات الأقسام
//   /subject/math/practice/:q?units=…                   كل بنود القسم من هالوحدات بترتيب الكتاب (بشاشة كاملة)
// قبل الاشتراك: بنود الدرس المجاني بس.

const ALL_UNITS = MATH_BOOKS.flatMap((b) => b.units.map((u) => `${b.id}-${u.n}`))

/** الوحدات من الرابط، بترتيب الكتاب (الجبر ثم الهندسة)؛ فاضية = الكتابان كلهما */
const unitsOf = (p: URLSearchParams) => {
  const set = new Set((p.get('units') ?? '').split(','))
  return ALL_UNITS.filter((k) => set.has(k))
}
const scopeQuery = (units: string[]) => (units.length ? `?units=${units.join(',')}` : '')

/** دروس النطاق بترتيب الكتاب، و«تمرينات ومسائل» كل وحدة بآخرها */
const scopeLessons = (units: string[]) =>
  (units.length ? units : ALL_UNITS).flatMap((k) => {
    const d = UNIT_LESSONS[k]
    return d ? [...d.lessons.map((l) => l.id), d.exercisesId] : []
  }).filter((id): id is string => !!id && !!LESSONS[id])

/** كل بنود القسم n من هالدروس، مع مكانها الأصلي (للأخطاء) */
const questionEntries = (n: number, ids: string[]): Entry[] =>
  ids.flatMap((lessonId) =>
    LESSONS[lessonId].sections.flatMap((s, si) => (s.q === n ? s.items.map((item, ii) => ({ item, ref: { lessonId, si, ii } })) : [])),
  )

export default function MathPractice() {
  const t = useT()
  const [params, setParams] = useSearchParams()
  const units = unitsOf(params)
  const owned = useOwned().includes('math')
  const canOpen = useCanOpenLesson()
  const showSubscribe = useSubscribeSheet((s) => s.show)
  const all = scopeLessons(units)
  const open = all.filter(canOpen)

  const set = (next: string[]) => setParams(next.length ? { units: ALL_UNITS.filter((k) => next.includes(k)).join(',') } : {}, { replace: true })
  const toggle = (k: string) => set(units.includes(k) ? units.filter((u) => u !== k) : [...units, k])
  const chip = (on: boolean) =>
    cn('h-10 shrink-0 rounded-full px-4 text-sm font-black transition active:scale-95', on ? 'bg-primary text-primary-foreground shadow-[0_3px_0_rgb(0_0_0/0.15)]' : 'bg-sheet-card text-ink-2 ring-1 ring-rule')

  return (
    <main className="pb-[calc(env(safe-area-inset-bottom)+7.5rem)]">
      <PageHeader title={t('mathExam.practiceTitle')} />
      <section className="px-4 pt-4">
        {!owned && <SubscribeStrip subject="math" />}
        <h3 className="text-[15px] font-black">{t('mathExam.scope')}</h3>
        <button type="button" aria-pressed={!units.length} onClick={() => set([])} className={cn(chip(!units.length), 'mt-2')}>
          {t('mathExam.all')}
        </button>
        {MATH_BOOKS.map((b) => {
          const keys = b.units.map((u) => `${b.id}-${u.n}`)
          const whole = keys.every((k) => units.includes(k)) && units.length === keys.length
          return (
            <div key={b.id} className="mt-3">
              <div className="flex flex-wrap gap-2">
                <button type="button" aria-pressed={whole} onClick={() => set(keys)} className={chip(whole)}>
                  {t('mathExam.wholeBook', { book: b.title })}
                </button>
                {b.units.map((u) => {
                  const k = `${b.id}-${u.n}`
                  return (
                    <button key={k} type="button" aria-pressed={units.includes(k)} onClick={() => toggle(k)} className={cn(chip(units.includes(k)), 'w-10 px-0')}>
                      {u.n}
                    </button>
                  )
                })}
              </div>
            </div>
          )
        })}
        <p className="mt-2 text-xs text-ink-3">
          {units.length
            ? units.map((k) => { const [b, n] = k.split('-'); const book = MATH_BOOKS.find((x) => x.id === b)!; return `${book.title} ${n}: ${book.units.find((u) => String(u.n) === n)?.title}` }).join('، ')
            : t('mathExam.practiceText')}
        </p>
        {!owned && <p className="mt-1 text-xs font-bold text-primary">{t('mathExam.freeOnly')}</p>}
      </section>

      <h3 className="px-4 pt-6 text-lg font-black">{t('mathExam.questionsTitle')}</h3>
      <p className="px-4 pt-0.5 text-sm text-ink-3">{t('mathExam.questionsHint')}</p>
      <ol className="flex flex-col gap-3 px-4 pt-3">
        {MATH_QUESTIONS.map((q) => (
          <li key={q.n}>
            <ExamQuestionCard
              q={q}
              label={q.label}
              count={questionEntries(q.n, all).length}
              to={`/subject/math/practice/${q.n}${scopeQuery(units)}`}
              locked={questionEntries(q.n, open).length === 0}
              onClick={() => showSubscribe({ subjects: ['math'] })}
            />
          </li>
        ))}
      </ol>
    </main>
  )
}

export function MathPracticeRun() {
  const t = useT()
  const { q: qParam } = useParams()
  const [params] = useSearchParams()
  const canOpen = useCanOpenLesson()
  const units = unitsOf(params)
  const back = `/subject/math/practice${scopeQuery(units)}`
  const q = MATH_QUESTIONS.find((x) => String(x.n) === qParam)
  const entries = q ? questionEntries(q.n, scopeLessons(units).filter(canOpen)) : []
  if (!q || !entries.length) return <Navigate to={back} replace />
  return (
    <PartRun
      key={`${q.n}-${units.join(',')}`}
      n={q.n}
      entries={entries}
      roundKey={`scope:${units.join(',') || 'all'}:${q.n}`}
      closeTo={back}
      label={units.length ? units.map((k) => k.replace('algebra-', t('mathExam.algShort')).replace('geometry-', t('mathExam.geoShort'))).join('، ') : t('mathExam.all')}
    />
  )
}

/** مدخل التدريب: بصفحة المادة (كتاب الجبر أو الهندسة كله) وبصفحة الوحدة (هالوحدة) */
export function MathPracticeCard({ units, text, className }: { units: string[]; text: string; className?: string }) {
  const t = useT()
  return (
    <Link
      to={`/subject/math/practice${scopeQuery(units)}`}
      className={cn('flex items-center gap-3 rounded-2xl bg-accent p-4 text-ink shadow-sheet-card ring-1 ring-primary/15 active:scale-[0.98]', className)}
    >
      <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
        <IconRenderer name="test_outlined" width={24} height={24} />
      </span>
      <span className="min-w-0 flex-1 leading-tight">
        <span className="block text-[16px] font-black">{t('mathExam.practiceTitle')}</span>
        <span className="mt-1 block text-[13px] text-ink-2">{text}</span>
        <span className="mt-2 flex flex-wrap gap-1">
          {MATH_QUESTIONS.map((q) => (
            <span key={q.n} className="rounded-md bg-surface px-1.5 py-0.5 text-[11px] font-black text-primary ring-1 ring-primary/15">
              {q.short}
            </span>
          ))}
        </span>
      </span>
      <IconRenderer name="arrow_left_outlined" width={20} height={20} className="shrink-0 text-primary" />
    </Link>
  )
}
