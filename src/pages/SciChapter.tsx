import { Navigate, useParams } from 'react-router-dom'
import ContentGatePage from '@/module/content/ContentGate'
import { useSubjectContent } from '@/module/content/store'
import PageHeader from '@/layout/PageHeader'
import { useT } from '@/lib/i18n'
import LessonRows from '@/module/home/components/LessonRows'
import { isEvalChapter } from '@/module/home/data'
import { paperSubject } from '@/module/lesson/paper-subjects'

// /subject/:sid/chapter/:key — دروس فصل من الكتاب بترتيب الكتاب
export default function SciChapter() {
  const t = useT()
  const { sid, key } = useParams()
  const ps = paperSubject(sid)
  const content = useSubjectContent(sid)
  const chapter = ps?.units.flatMap((u) => ps.chapters(u.n)).find((c) => c.key === key)
  if (ps && !chapter && content !== 'none' && content !== 'ready') return <ContentGatePage subject={ps.id} state={content} skeleton="lessons" />
  if (!ps || !chapter) return <Navigate to={`/subject/${sid ?? 'science'}`} replace />
  const ev = isEvalChapter(chapter.key)
  const title = ev ? t('science.unitEval') : chapter.title

  return (
    <main className="pb-[calc(env(safe-area-inset-bottom)+7.5rem)] desk:pb-12">
      <PageHeader title={ev ? t('home.unit', { n: chapter.unit }) : t('science.chapterN', { n: chapter.n })} heading={title} />
      <h3 className="px-4 pt-6 text-lg font-black">{t('science.lessonsTitle')}</h3>
      <LessonRows subject={ps.id} rows={chapter.lessons.map((l) => ({ ...l, exercises: ev }))} />
    </main>
  )
}
