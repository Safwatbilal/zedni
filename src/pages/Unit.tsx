import { Link, Navigate, useParams } from 'react-router-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import PageHeader from '@/layout/PageHeader'
import { useT } from '@/lib/i18n'
import LessonRows from '@/module/home/components/LessonRows'
import { MATH_BOOKS, UNIT_LESSONS } from '@/module/home/data'
import { MathPracticeCard } from './MathPractice'

// /subject/math/unit/:book/:n — دروس الوحدة بترتيب الكتاب، وبآخرها «تمرينات ومسائل» الوحدة
export default function Unit() {
  const t = useT()
  const { book: bookId, n } = useParams()
  const book = MATH_BOOKS.find((b) => b.id === bookId)
  const unit = book?.units.find((u) => String(u.n) === n)
  if (!book || !unit) return <Navigate to="/home" replace />
  const data = UNIT_LESSONS[`${book.id}-${unit.n}`]

  return (
    <main className="pb-[calc(env(safe-area-inset-bottom)+7.5rem)]">
      <PageHeader title={`${t('home.unit', { n: unit.n })}: ${unit.title}`} />

      {!data ? (
        <div className="mx-4 mt-6 rounded-2xl bg-sheet-card p-6 text-center shadow-sheet-card">
          <p className="text-lg font-black">{t('home.soon')}</p>
        </div>
      ) : (
        <>
        <MathPracticeCard units={[`${book.id}-${unit.n}`]} text={t('mathExam.practiceUnitText')} className="mx-4 mt-4" />
        <h3 className="px-4 pt-6 text-lg font-black">{t('lesson.lessonsTitle')}</h3>
        <LessonRows
          subject="math"
          rows={[...data.lessons, { title: t('lesson.unitExercises'), pages: data.exercises, exercises: true, id: data.exercisesId }]}
        />
        {/* وحدة المجسّمات: قوانينها كلها بصفحة وحدة */}
        {data.lessons.some((l) => l.id?.startsWith('geo-4-')) && (
          <Link to="/subject/math/formulas?g=solids" className="mx-4 mt-3 flex items-center gap-3 rounded-2xl bg-primary/8 p-3.5 active:scale-[0.98]">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent text-primary ring-1 ring-primary/20">
              <IconRenderer name="cube_outlined" width={24} height={24} />
            </span>
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block text-[16px] font-black">{t('formulas.unitRow')}</span>
              <span className="mt-1 block text-[13px] text-ink-3">{t('formulas.solidsHint')}</span>
            </span>
            <IconRenderer name="arrow_left_outlined" width={18} height={18} className="shrink-0 text-primary" />
          </Link>
        )}
        </>
      )}
    </main>
  )
}
