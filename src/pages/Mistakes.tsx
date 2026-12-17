import { Link } from 'react-router-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import PageHeader from '@/layout/PageHeader'
import { useT } from '@/lib/i18n'
import MistakesCard from '@/module/lesson/components/MistakesCard'
import { LESSONS } from '@/module/lesson/content'
import { sortedMistakes, useMistakes } from '@/module/lesson/mistakes'
import { useProgress } from '@/module/lesson/progress'
import { SUBJECTS_BY_GRADE, subjectOfLesson, type SubjectId } from '@/module/home/data'

// /mistakes — تبويب «صحّح الأخطاء»: الأسئلة اللي غلط فيها الطالب، مجمّعة حسب المادة، وجوّا كل مادة حسب الدرس.
// كل مادة إلها تصحيح لحالها: ما منخلط رياضيات مع علوم بنفس الورقة.
export default function Mistakes() {
  const t = useT()
  const items = useMistakes((s) => s.items)
  // لسا ما تدرّب ولا مرة؟ ما منهنّيه بـ ✓ خضرا على شي ما عمله
  const practiced = useProgress((s) => Object.keys(s.sections).length > 0)
  const all = sortedMistakes(items).filter((m) => LESSONS[m.lessonId])
  const group = <K extends string>(list: typeof all, key: (m: (typeof all)[number]) => K) =>
    list.reduce<Record<string, typeof all>>((g, m) => ({ ...g, [key(m)]: [...(g[key(m)] ?? []), m] }), {})
  // ترتيب المواد متل ترتيبها بالرئيسية
  const order = SUBJECTS_BY_GRADE.ninth.map((s) => s.id)
  const bySubject = Object.entries(group(all, (m) => subjectOfLesson(m.lessonId))).sort(
    ([a], [b]) => order.indexOf(a as SubjectId) - order.indexOf(b as SubjectId),
  ) as [SubjectId, typeof all][]

  return (
    <main className="pb-[calc(env(safe-area-inset-bottom)+7.5rem)] desk:pb-12">
      <PageHeader title={t('nav.mistakes')} back={false} />
      {all.length === 0 && !practiced ? (
        <div className="flex flex-col items-center px-8 pt-16 text-center">
          <span className="grid size-28 place-items-center rounded-full bg-muted text-ink-3">
            <IconRenderer name="redo_outlined" width={52} height={52} />
          </span>
          <h2 className="mt-4 text-xl font-black">{t('mistakes.newTitle')}</h2>
          <p className="mt-1.5 text-ink-3">{t('mistakes.newHint')}</p>
          <Link to="/home" className="mt-5 flex h-12 items-center justify-center rounded-2xl bg-primary px-8 text-[15px] font-black text-primary-foreground active:scale-[0.98]">
            {t('mistakes.newCta')}
          </Link>
        </div>
      ) : all.length === 0 ? (
        <div className="flex flex-col items-center px-8 pt-16 text-center">
          <span className="grid size-28 place-items-center rounded-full bg-good-soft text-good-strong">
            <IconRenderer name="tick_filled" width={56} height={56} />
          </span>
          <h2 className="mt-4 text-xl font-black">{t('mistakes.emptyTitle')}</h2>
          <p className="mt-1.5 text-ink-3">{t('mistakes.emptyHint')}</p>
        </div>
      ) : (
        bySubject.map(([subject, list]) => (
          <section key={subject} className="pb-2">
            <MistakesCard
              title={t(`subjects.${subject}`)}
              count={list.length}
              to={`/mistakes/run?subject=${subject}`}
              cta={t('mistakes.fixSubject')}
            />
            <ul className="flex flex-col gap-3 px-4 pt-3">
              {Object.entries(group(list, (m) => m.lessonId)).map(([id, rows]) => {
                const lesson = LESSONS[id]
                const sections = [...new Set(rows.map((m) => m.si))]
                return (
                  <li key={id}>
                    <Link to={`/mistakes/run?lesson=${id}`} className="flex items-center gap-3 rounded-2xl bg-card p-3.5 shadow-sheet-card active:scale-[0.98]">
                      <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-bad-soft text-[17px] font-black text-bad">{rows.length}</span>
                      <span className="min-w-0 flex-1 leading-tight">
                        <span className="block text-[16px] font-black">{lesson.title}</span>
                        <span className="mt-1 block truncate text-[13px] text-ink-3">{sections.map((si) => lesson.sections[si]?.title).filter(Boolean).join(' · ')}</span>
                      </span>
                      <IconRenderer name="arrow_left_outlined" width={20} height={20} className="shrink-0 text-primary" />
                    </Link>
                  </li>
                )
              })}
            </ul>
          </section>
        ))
      )}
    </main>
  )
}
