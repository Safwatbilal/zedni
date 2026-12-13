import { Link } from 'react-router-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { LESSONS } from '@/module/lesson/content'
import { useSubscribeSheet } from '@/module/subscribe/store'
import { FREE_LESSON, type SubjectId } from '../data'
import { useCanOpenLesson, useOwned } from '../store'

export type LessonRow = { id?: string; title: string; pages: [number, number]; /** «تمرينات ومسائل» / «تقويم الوحدة»: بلا «الدرس n» */ exercises?: boolean }

// دروس وحدة (رياضيات) أو فصل (علوم) بترتيب الكتاب.
// الدرس بينفتح لما تكون تمارينه جاهزة؛ قبل الاشتراك الدرس المجاني بس، والباقي مقفل وبيفتح لوحة الاشتراك
export default function LessonRows({ rows, subject }: { rows: LessonRow[]; subject: SubjectId }) {
  const t = useT()
  const owned = useOwned().includes(subject)
  const canOpen = useCanOpenLesson()
  const showSubscribe = useSubscribeSheet((s) => s.show)
  return (
    <ol className="flex flex-col gap-3 px-4 pt-3">
      {rows.map((l, i) => {
        const ready = !!l.id && !!LESSONS[l.id]
        const open = ready && canOpen(l.id!)
        const isFree = !owned && l.id === FREE_LESSON[subject]
        const row = cn(
          'flex w-full items-center gap-3 rounded-2xl p-3 text-start',
          open ? 'bg-sheet-card shadow-sheet-card ring-2 ring-primary active:scale-[0.98]' : 'bg-sheet-card/60',
        )
        const inner = (
          <>
            <span className={cn('grid size-11 shrink-0 place-items-center rounded-xl', open ? 'bg-accent text-primary ring-1 ring-primary/20' : 'bg-locked text-ink-3')}>
              <IconRenderer name={l.exercises ? 'test_outlined' : 'lesson_outlined'} width={22} height={22} />
            </span>
            <span className="min-w-0 flex-1 leading-tight">
              {!l.exercises && <span className="block text-xs font-bold text-ink-3">{t('lesson.lessonN', { n: i + 1 })}</span>}
              <span className={cn('block text-[15px] font-bold', open ? 'text-ink' : 'text-ink-3')}>{l.title}</span>
              <span className="mt-0.5 block text-xs text-ink-3">{t('lesson.pages', { from: l.pages[0], to: l.pages[1] })}</span>
            </span>
            {isFree && <span className="shrink-0 rounded-full bg-primary/12 px-2 py-0.5 text-[11px] font-black text-primary">{t('home.free')}</span>}
            {open ? (
              <span className="flex shrink-0 items-center gap-1 text-sm font-black text-primary">
                {t('home.start')}
                <IconRenderer name="arrow_left_outlined" width={18} height={18} />
              </span>
            ) : (
              <IconRenderer name="lock_outlined" width={22} height={22} className="shrink-0 text-ink-3" aria-label={t('home.locked')} />
            )}
          </>
        )
        return (
          <li key={`${l.id ?? ''}-${l.title}`}>
            {open ? (
              <Link to={`/lesson/${l.id}`} className={row}>
                {inner}
              </Link>
            ) : ready ? (
              <button type="button" onClick={() => showSubscribe({ subjects: [subject] })} className={row}>
                {inner}
              </button>
            ) : (
              <div aria-disabled className={row}>
                {inner}
              </div>
            )}
          </li>
        )
      })}
    </ol>
  )
}
