import { Link, Navigate, useParams } from 'react-router-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import PageHeader from '@/layout/PageHeader'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import LessonRows from '@/module/home/components/LessonRows'
import ContentGatePage, { ContentGateBox } from '@/module/content/ContentGate'
import { useSubjectContent } from '@/module/content/store'
import { FREE_LESSON, isEvalChapter } from '@/module/home/data'
import { useOwned } from '@/module/home/store'
import { LESSONS } from '@/module/lesson/content'
import { paperSubject } from '@/module/lesson/paper-subjects'
import { sectionKey, useProgress } from '@/module/lesson/progress'
import type { SciChapter } from '@/module/lesson/types'

// /subject/:sid/unit/:n — العلوم: فصول الوحدة بترتيب الكتاب، وبآخرها «تقويم الوحدة» (فصل مفتاحه bio-n-eval).
// التربية الدينية (بلا فصول): دروس الوحدة مباشرة.
export default function SciUnit() {
  const t = useT()
  const { sid, n } = useParams()
  const ps = paperSubject(sid)
  const progress = useProgress((s) => s.sections)
  const content = useSubjectContent(sid) // backend subjects: downloaded or fetched online; re-renders when lessons arrive
  const owned = useOwned().includes(ps?.id ?? 'science')
  const unit = ps?.units.find((u) => String(u.n) === n)
  // A backend subject's units arrive with its content: wait for it (or say it is offline) before deciding the unit is missing
  if (ps && !unit && content !== 'none' && content !== 'ready') return <ContentGatePage subject={ps.id} state={content} skeleton="lessons" />
  if (!ps || !unit) return <Navigate to={`/subject/${sid ?? 'science'}`} replace />
  const chapters = ps.chapters(unit.n)
  const lessonDone = (id: string) => !!LESSONS[id] && LESSONS[id].sections.every((_, i) => progress[sectionKey(id, i)])

  // الفصل بيفتح لما يكون فيه درس جاهز؛ قبل الاشتراك فصل الدرس المجاني بس (والباقي بيبيّن دروسه مقفلة)
  const chapterHref = (c: SciChapter) => (isEvalChapter(c.key) && c.lessons.length === 1 ? `/lesson/${c.lessons[0].id}` : `/subject/${ps.id}/chapter/${c.key}`)

  return (
    <main className="pb-[calc(env(safe-area-inset-bottom)+7.5rem)] desk:pb-12">
      <PageHeader title={t('home.unit', { n: unit.n })} heading={unit.title} />
      {!chapters.length ? (
        <div className="mx-4 mt-6 rounded-2xl bg-card p-6 text-center shadow-sheet-card">
          <p className="text-lg font-black">{t('home.soon')}</p>
        </div>
      ) : (
        <>
          {ps.flat ? (
            <>
              <ContentGateBox subject={ps.id} state={content} skeleton="lessons" className="mx-4 mt-4" />
              <h3 className="px-4 pt-6 text-lg font-black">{t('religion.lessonsTitle')}</h3>
              <LessonRows subject={ps.id} rows={chapters.flatMap((c) => c.lessons)} />
            </>
          ) : (
          <>
          <h3 className="px-4 pt-6 text-lg font-black">{t('science.chaptersTitle')}</h3>
          <ol className="flex flex-col gap-3 px-4 pt-3">
            {chapters.map((c) => {
              const ev = isEvalChapter(c.key)
              const ready = c.lessons.some((l) => LESSONS[l.id])
              const locked = !owned && !c.lessons.some((l) => l.id === FREE_LESSON[ps.id])
              const finished = ready && c.lessons.every((l) => lessonDone(l.id))
              const row = cn(
                'flex w-full items-center gap-3 rounded-2xl p-3 text-start',
                ready && !locked ? 'bg-card shadow-sheet-card ring-2 ring-primary active:scale-[0.98]' : ready ? 'bg-card shadow-sheet-card active:scale-[0.98]' : 'bg-sheet-card/60',
              )
              const inner = (
                <>
                  <span
                    className={cn(
                      'grid size-11 shrink-0 place-items-center rounded-xl text-lg font-black',
                      finished ? 'bg-good-soft text-good' : ready && !locked ? 'bg-soft text-primary ring-1 ring-soft-edge' : ready ? 'bg-surface text-primary' : 'bg-locked text-ink-3',
                    )}
                  >
                    {finished ? <IconRenderer name="tick_outlined" width={22} height={22} /> : ev ? <IconRenderer name="test_outlined" width={22} height={22} /> : c.n}
                  </span>
                  <span className="min-w-0 flex-1 leading-tight">
                    {!ev && <span className="block text-xs font-bold text-ink-3">{t('science.chapterN', { n: c.n })}</span>}
                    <span className={cn('block text-[15px] font-bold', ready ? 'text-ink' : 'text-ink-3')}>{ev ? t('science.unitEval') : c.title}</span>
                    {!ev && <span className="mt-0.5 block text-xs text-ink-3">{t('home.lessons', { count: c.lessons.length })}</span>}
                    {/* حالياً بلا أرقام صفحات:
                    <span className="mt-0.5 block text-xs text-ink-3">
                      {!ev && `${t('home.lessons', { count: c.lessons.length })} · `}
                      {t('lesson.pages', { from: c.pages[0], to: c.pages[1] })}
                    </span> */}
                  </span>
                  {ready && !locked ? (
                    <IconRenderer name="arrow_left_outlined" width={20} height={20} className="shrink-0 text-primary" />
                  ) : (
                    <IconRenderer name="lock_outlined" width={22} height={22} className="shrink-0 text-ink-3" aria-label={t('home.locked')} />
                  )}
                </>
              )
              return (
                <li key={c.key}>
                  {ready ? (
                    <Link to={chapterHref(c)} className={row}>
                      {inner}
                    </Link>
                  ) : (
                    <div aria-disabled className={row}>
                      {inner}
                    </div>
                  )}
                </li>
              )
            })}
          </ol>
          </>
          )}
        </>
      )}
    </main>
  )
}
