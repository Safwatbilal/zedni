import { Link } from 'react-router-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import PageHeader from '@/layout/PageHeader'
import { useT } from '@/lib/i18n'
import MistakesCard from '@/module/lesson/components/MistakesCard'
import { LESSONS } from '@/module/lesson/content'
import { sortedMistakes, useMistakes } from '@/module/lesson/mistakes'

// /mistakes — تبويب «صحّح الأخطاء»: كل الأسئلة اللي غلط فيها الطالب بكل الدروس، مجمّعة حسب الدرس.
export default function Mistakes() {
  const t = useT()
  const items = useMistakes((s) => s.items)
  const all = sortedMistakes(items).filter((m) => LESSONS[m.lessonId])
  const byLesson = Object.entries(
    all.reduce<Record<string, typeof all>>((g, m) => ({ ...g, [m.lessonId]: [...(g[m.lessonId] ?? []), m] }), {}),
  )

  return (
    <main className="pb-[calc(env(safe-area-inset-bottom)+7.5rem)]">
      <PageHeader title={t('nav.mistakes')} back={false} />
      {all.length === 0 ? (
        <div className="flex flex-col items-center px-8 pt-16 text-center">
          <span className="grid size-28 place-items-center rounded-full bg-good-soft text-good-strong">
            <IconRenderer name="tick_filled" width={56} height={56} />
          </span>
          <h2 className="mt-4 text-xl font-black">{t('mistakes.emptyTitle')}</h2>
          <p className="mt-1.5 text-ink-3">{t('mistakes.emptyHint')}</p>
        </div>
      ) : (
        <>
          <MistakesCard title={t('mistakes.all')} count={all.length} hint={t('mistakes.hint')} to="/mistakes/run" cta={t('mistakes.fixAll')} />
          <h3 className="px-4 pt-6 text-lg font-black">{t('mistakes.byLesson')}</h3>
          <ul className="flex flex-col gap-3 px-4 pt-3">
            {byLesson.map(([id, list]) => {
              const lesson = LESSONS[id]
              const sections = [...new Set(list.map((m) => m.si))]
              return (
                <li key={id}>
                  <Link to={`/mistakes/run?lesson=${id}`} className="flex items-center gap-3 rounded-2xl bg-sheet-card p-3.5 shadow-sheet-card active:scale-[0.98]">
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-bad-soft text-[17px] font-black text-bad">{list.length}</span>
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
        </>
      )}
    </main>
  )
}
