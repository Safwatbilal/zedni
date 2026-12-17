import { useEffect } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import PageHeader from '@/layout/PageHeader'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { InfoButton } from '@/module/home/components/SubjectInfo'
import { autoShowSubscribe } from '@/module/subscribe/store'
import SubjectIntro from '@/module/home/components/SubjectIntro'
import UnitList from '@/module/home/components/UnitList'
import { MATH_BOOKS, READY_SUBJECTS, SUBJECT_TABS, SUBJECTS_BY_GRADE, type SubjectId } from '@/module/home/data'
import { paperSubject } from '@/module/lesson/paper-subjects'
import PracticeEntryCard from '@/module/lesson/components/PracticeEntryCard'
import SubscribeStrip from '@/module/subscribe/SubscribeStrip'
import SubjectExamCards from '@/module/exam/SubjectExamCards'
import SolutionCard from '@/module/exam/SolutionCard'
import DownloadCard from '@/module/content/DownloadCard'
import { useSubjectContent } from '@/module/content/store'
import { ContentGateBox } from '@/module/content/ContentGate'
import { MathPracticeCard } from './MathPractice'
import { useHomeStore, useOwned } from '@/module/home/store'

// /subject/:id — صفحة المادة: كتبها (للرياضيات: الجبر والهندسة) ووحدات كل كتاب، وللعلوم وحدات الكتاب
export default function Subject() {
  const t = useT()
  const { id } = useParams()
  const grade = useHomeStore((s) => s.grade)
  const bookId = useHomeStore((s) => s.book)
  const setBook = useHomeStore((s) => s.setBook)
  const tabs = SUBJECT_TABS[id as SubjectId]
  const tabIdx = useHomeStore((s) => Math.min(s.tab[id as SubjectId] ?? 0, (tabs?.length ?? 1) - 1))
  const setTab = useHomeStore((s) => s.setTab)
  const owned = useOwned()
  // Backend subjects (religion): downloaded, or fetched online for this session
  const content = useSubjectContent(id === 'religion' ? id : undefined)
  // The "what's in this subject" sheet no longer opens by itself: only from the ⓘ button (2026-12-16)
  const isReady = !!READY_SUBJECTS[grade]?.includes(id as SubjectId)
  // A locked ready subject: the subscribe page opens by itself, once per subject per app launch
  const locked = isReady && !owned.includes(id as SubjectId)
  useEffect(() => {
    if (locked) autoShowSubscribe(id as SubjectId)
  }, [locked, id])

  const subject = SUBJECTS_BY_GRADE[grade].find((s) => s.id === id)
  if (!subject) return <Navigate to="/home" replace />

  const book = MATH_BOOKS.find((b) => b.id === bookId) ?? MATH_BOOKS[0]
  const ps = paperSubject(subject.id)

  return (
    <main className="pb-[calc(env(safe-area-inset-bottom)+7.5rem)] desk:pb-12">
      <PageHeader
        title={t(`subjects.${subject.id}`)}
        icon={<IconRenderer name={subject.icon} width={24} height={24} className="text-primary" />}
        action={<InfoButton id={subject.id} tone="light" />}
      />

      {/* After the subject's paper: the official exam with its answers, first, for every student of the grade */}
      <SolutionCard subject={subject.id} className="mx-4 mt-4" />

      {subject.id === 'math' && READY_SUBJECTS[grade]?.includes('math') ? (
        // الدروس كلها ظاهرة؛ قبل الاشتراك مقفلة إلا الدرس الأول (مجاني)، وفوقها سطر «اشترك»
        <section className="px-4 pt-4">
          {!owned.includes(subject.id) && <SubscribeStrip subject={subject.id} />}
          {/* الكتاب: جبر أو هندسة */}
          <div role="tablist" className="mb-4 grid grid-cols-2 gap-2 rounded-2xl bg-sheet-card p-1.5">
            {MATH_BOOKS.map((b) => (
              <button
                key={b.id}
                type="button"
                role="tab"
                aria-selected={b.id === book.id}
                onClick={() => setBook(b.id)}
                className={cn(
                  'h-11 rounded-xl text-base font-bold transition',
                  b.id === book.id ? 'bg-primary text-primary-foreground' : 'text-ink-3',
                )}
              >
                {b.title}
              </button>
            ))}
          </div>
          <MathPracticeCard units={book.units.map((u) => `${book.id}-${u.n}`)} text={t('mathExam.practiceBookText', { book: book.title })} className="mb-4" />
          <UnitList book={book.id} units={book.units} />
          <SubjectExamCards />
        </section>
      ) : ps && READY_SUBJECTS[grade]?.includes(ps.id) ? (
        // العلوم والتربية الدينية: وحدات الكتاب، وكل وحدة فصولها أو دروسها (نفس قفل الرياضيات قبل الاشتراك)
        <section className="px-4 pt-4">
          {!owned.includes(subject.id) && <SubscribeStrip subject={subject.id} />}
          {/* Downloaded subjects (religion): download first, then it works offline */}
          {/* Backend subjects: the card explains offline study and has the «تحميل» button */}
          <DownloadCard subject={ps.id} className="mb-4" />
          {/* Not downloaded and offline: the units come from the backend too, so there is nothing to list */}
          <ContentGateBox subject={ps.id} state={content} skeleton="units" className="mb-4" />
          {/* Practice needs the lessons */}
          {(content === 'none' || content === 'ready') && <PracticeEntryCard ps={ps} className="mb-4" />}
          {tabs && (
            // Two-part book (social: history / geography, physics-chem: physics / chemistry)
            <div role="tablist" className="mb-4 grid grid-cols-2 gap-2 rounded-2xl bg-sheet-card p-1.5">
              {tabs.map((tb, i) => (
                <button
                  key={tb.title}
                  type="button"
                  role="tab"
                  aria-selected={i === tabIdx}
                  onClick={() => setTab(ps.id, i)}
                  className={cn('h-11 rounded-xl text-base font-bold transition', i === tabIdx ? 'bg-primary text-primary-foreground' : 'text-ink-3')}
                >
                  {tb.title}
                </button>
              ))}
            </div>
          )}
          <UnitList
            subject={ps.id}
            units={tabs ? ps.units.filter((u) => tabs[tabIdx].units.includes(u.n)).map((u, i) => ({ ...u, num: i + 1, title: u.title.replace(/^(التاريخ|الجغرافيا): /, '') })) : ps.units}
          />
        </section>
      ) : !owned.includes(subject.id) ? (
        // مادة لسا مو جاهزة: تعريفها وسعرها و«قريباً»
        <SubjectIntro subject={subject} />
      ) : (
        <div className="mx-4 mt-6 rounded-2xl bg-card p-6 text-center shadow-sheet-card">
          <p className="text-lg font-black">{t('home.soon')}</p>
          <p className="mt-1 text-sm text-ink-3">{t('home.soonHint')}</p>
        </div>
      )}
    </main>
  )
}
