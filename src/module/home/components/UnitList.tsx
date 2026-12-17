import { Link } from 'react-router-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { paperSubject } from '@/module/lesson/paper-subjects'
import { UNIT_LESSONS, type BookId, type Unit } from '../data'
import { isFreeLesson, useOwned } from '../store'

// وحدات الكتاب كقائمة عادية: الوحدة بتنفتح لما تكون دروسها جاهزة (بـ UNIT_LESSONS، وللعلوم والدينية لما يكون إلها فصول)
export default function UnitList({ subject = 'math', book, units }: { subject?: 'math' | 'science' | 'religion' | 'physics-chem' | 'social' | 'english' | 'arabic' | 'french'; book?: BookId; units: Unit[] }) {
  const t = useT()
  const owned = useOwned().includes(subject)
  const ps = paperSubject(subject)
  return (
    <ol className="flex flex-col gap-3">
      {units.map((u) => {
        const sci = ps ? ps.chapters(u.n) : undefined
        const data = sci ? undefined : UNIT_LESSONS[`${book}-${u.n}`]
        const open = sci ? sci.length > 0 : !!data
        // قبل الاشتراك: الوحدة بتنفتح لتشوف دروسها، بس مقفلة إلا وحدة الدرس المجاني
        const hasFree = sci ? sci.some((c) => c.lessons.some((l) => isFreeLesson(subject, l.id))) : !!data?.lessons.some((l) => isFreeLesson(subject, l.id))
        const locked = !owned && !hasFree
        const row = cn(
          'flex w-full items-center gap-3 rounded-2xl p-3 text-start transition',
          open && !locked ? 'bg-card shadow-sheet-card ring-2 ring-primary active:scale-[0.98]' : open ? 'bg-card shadow-sheet-card active:scale-[0.98]' : 'bg-sheet-card/60',
        )
        const inner = (
          <>
            <span
              className={cn(
                'grid size-12 shrink-0 place-items-center rounded-xl text-lg font-black',
                open && !locked ? 'bg-soft text-primary ring-1 ring-soft-edge' : open ? 'bg-surface text-primary' : 'bg-locked text-ink-3',
              )}
            >
              {u.num ?? u.n}
            </span>
            <span className="min-w-0 flex-1 leading-tight">
              <span className={cn('block text-[15px] font-bold', open ? 'text-ink' : 'text-ink-3')}>{u.title}</span>
              <span className="mt-1 block text-xs text-ink-3">{t('home.lessons', { count: u.lessons })}</span>
            </span>
            {open && locked ? (
              <IconRenderer name="lock_outlined" width={20} height={20} className="shrink-0 text-ink-3" aria-label={t('home.locked')} />
            ) : open ? (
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
          <li key={u.n}>
            {open ? (
              <Link to={sci ? `/subject/${subject}/unit/${u.n}` : `/subject/math/unit/${book}/${u.n}`} className={row}>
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
  )
}
