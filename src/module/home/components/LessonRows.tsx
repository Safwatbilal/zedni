import { Link } from 'react-router-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { LESSONS } from '@/module/lesson/content'
import { sectionKey, useProgress } from '@/module/lesson/progress'
import { lessonDone } from '../progress'
import { useSubscribeSheet } from '@/module/subscribe/store'
import { FREE_LESSON, type SubjectId } from '../data'
import { useCanOpenLesson, useOwned } from '../store'
import { useContent } from '@/module/content/store'

export type LessonRow = { id?: string; title: string; pages: [number, number]; /** «تمرينات ومسائل» / «تقويم الوحدة»: بلا «الدرس n» */ exercises?: boolean }

// دروس وحدة (رياضيات) أو فصل (علوم) بترتيب الكتاب.
// الدرس بينفتح لما تكون تمارينه جاهزة؛ قبل الاشتراك الدرس المجاني بس، والباقي مقفل وبيفتح لوحة الاشتراك.
// وين وصل الطالب بيبيّن لحاله: اللي خلص عليه ✓ أخضر، أول درس ما خلص بإطار و«ابدأ» (أو «تابع» إذا بلّش فيه)، والباقي سهم رمادي
export default function LessonRows({ rows, subject }: { rows: LessonRow[]; subject: SubjectId }) {
  const t = useT()
  const owned = useOwned().includes(subject)
  const canOpen = useCanOpenLesson()
  const showSubscribe = useSubscribeSheet((s) => s.show)
  const sections = useProgress((s) => s.sections)
  useContent((s) => s.rev) // re-render when downloaded lessons arrive or update
  const isOpen = (l: LessonRow) => !!l.id && !!LESSONS[l.id] && canOpen(l.id)
  const isDone = (l: LessonRow) => isOpen(l) && lessonDone(l.id!, sections)
  const nextId = rows.find((l) => isOpen(l) && !isDone(l))?.id
  return (
    <ol className="flex flex-col gap-3 px-4 pt-3">
      {rows.map((l, i) => {
        const ready = !!l.id && !!LESSONS[l.id]
        const open = ready && canOpen(l.id!)
        const isFree = !owned && l.id === FREE_LESSON[subject]
        const done = isDone(l)
        const next = open && l.id === nextId
        const started = next && LESSONS[l.id!].sections.some((_, si) => sections[sectionKey(l.id!, si)])
        const row = cn(
          'flex w-full items-center gap-3 rounded-2xl p-3 text-start',
          open ? 'bg-card shadow-sheet-card active:scale-[0.98]' : 'bg-sheet-card/60',
          // outline مش ring: shadow-sheet-card بيمحي ظل الـ ring
          next && 'outline-2 outline-primary',
        )
        const inner = (
          <>
            <span className={cn('grid size-11 shrink-0 place-items-center rounded-xl', open ? 'bg-soft text-primary ring-1 ring-soft-edge' : 'bg-locked text-ink-3')}>
              <IconRenderer name={l.exercises ? 'test_outlined' : 'lesson_outlined'} width={22} height={22} />
            </span>
            <span className="min-w-0 flex-1 leading-tight">
              {!l.exercises && <span className="block text-xs font-bold text-ink-3">{t('lesson.lessonN', { n: i + 1 })}</span>}
              <span className={cn('block text-[15px] font-bold', open ? 'text-ink' : 'text-ink-3')}>{l.title}</span>
              {/* حالياً بلا أرقام صفحات:
              <span className="mt-0.5 block text-xs text-ink-3">{t('lesson.pages', { from: l.pages[0], to: l.pages[1] })}</span> */}
            </span>
            {isFree && <span className="shrink-0 rounded-full bg-soft ring-1 ring-soft-edge px-2 py-0.5 text-[11px] font-black text-primary">{t('home.free')}</span>}
            {done ? (
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-good-strong text-white" aria-label={t('home.done')}>
                <IconRenderer name="tick_outlined" width={16} height={16} />
              </span>
            ) : next ? (
              <span className="flex shrink-0 items-center gap-1 text-sm font-black text-primary">
                {t(started ? 'home.resume' : 'home.start')}
                <IconRenderer name="arrow_left_outlined" width={18} height={18} />
              </span>
            ) : open ? (
              <IconRenderer name="arrow_left_outlined" width={18} height={18} className="shrink-0 text-ink-3" />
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
