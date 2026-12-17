import { IconRenderer } from '@/assets/icons/iconRenderer'
import PageHeader from '@/layout/PageHeader'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { retryLive, type useSubjectContent } from './store'

type GateState = ReturnType<typeof useSubjectContent>

/**
 * What is loading, so the skeleton has the shape of what will appear (no spinners):
 * units = the subject page (practice card + unit cards), lessons = lesson rows of a unit,
 * questions = exam-part cards (lesson page, practice page), run = one question being answered.
 */
export type SkeletonKind = 'units' | 'lessons' | 'questions' | 'run'

/** One placeholder block. */
const Bone = ({ className }: { className?: string }) => <span aria-hidden className={cn('block animate-pulse rounded-lg bg-ink/8', className)} />

/** Same box as UnitList's unit card. */
const UnitCard = () => (
  <div className="flex items-center gap-3 rounded-2xl bg-card p-3 shadow-sheet-card">
    <Bone className="size-12 shrink-0 rounded-xl" />
    <span className="min-w-0 flex-1">
      <Bone className="h-4 w-2/3" />
      <Bone className="mt-2 h-3 w-1/4" />
    </span>
    <Bone className="h-4 w-10 shrink-0" />
  </div>
)

/** Same box as a LessonRows row. */
const LessonRow = () => (
  <div className="flex items-center gap-3 rounded-2xl bg-card p-3 shadow-sheet-card">
    <Bone className="size-11 shrink-0 rounded-xl" />
    <span className="min-w-0 flex-1">
      <Bone className="h-3 w-12" />
      <Bone className="mt-2 h-4 w-3/4" />
    </span>
    <Bone className="size-5 shrink-0 rounded-full" />
  </div>
)

/** Same box as ExamQuestionCard. */
const QuestionCard = () => (
  <div className="flex items-center gap-3 rounded-2xl bg-card p-3.5 shadow-sheet-card">
    <Bone className="size-13 shrink-0 rounded-2xl" />
    <span className="min-w-0 flex-1">
      <Bone className="h-3 w-24" />
      <Bone className="mt-2 h-4 w-4/5" />
      <span className="mt-2.5 flex gap-1.5">
        <Bone className="h-5 w-16 rounded-full" />
        <Bone className="h-5 w-14 rounded-full" />
      </span>
    </span>
    <Bone className="size-5 shrink-0 rounded-full" />
  </div>
)

function Skeleton({ kind, className }: { kind: SkeletonKind; className?: string }) {
  const t = useT()
  const list = (n: number, Row: () => React.JSX.Element, gap = 'gap-3') => (
    <div className={cn('flex flex-col', gap)}>
      {Array.from({ length: n }, (_, i) => (
        <Row key={i} />
      ))}
    </div>
  )
  return (
    <div role="status" aria-label={t('download.loadingLessons')} className={className}>
      {kind === 'units' && (
        <>
          {/* «تدرّب وامتحن نفسك» card, then the units */}
          <div className="mb-4 flex items-center gap-3 rounded-2xl bg-card p-4 shadow-sheet-card">
            <Bone className="size-12 shrink-0 rounded-xl" />
            <span className="min-w-0 flex-1">
              <Bone className="h-4 w-1/2" />
              <Bone className="mt-2 h-3 w-5/6" />
              <span className="mt-2.5 flex gap-1.5">
                {Array.from({ length: 5 }, (_, i) => (
                  <Bone key={i} className="size-6 rounded-md" />
                ))}
              </span>
            </span>
          </div>
          {list(6, UnitCard)}
        </>
      )}
      {kind === 'lessons' && (
        <>
          <Bone className="mb-3 h-5 w-28" />
          {list(5, LessonRow)}
        </>
      )}
      {kind === 'questions' && (
        <>
          <Bone className="h-5 w-36" />
          <Bone className="mt-2 mb-3 h-3 w-3/4" />
          {list(5, QuestionCard)}
        </>
      )}
      {kind === 'run' && (
        // One question: its text, then the answer choices
        <div className="rounded-3xl bg-card p-4 shadow-sheet-card">
          <Bone className="h-3 w-20" />
          <Bone className="mt-3 h-4 w-full" />
          <Bone className="mt-2 h-4 w-2/3" />
          <div className="mt-5 flex flex-col gap-2.5">
            {Array.from({ length: 4 }, (_, i) => (
              <Bone key={i} className="h-12 w-full rounded-2xl" />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

/**
 * What to show while a backend subject is not here yet: a skeleton of the page while it loads online,
 * a message when offline and not downloaded, or when loading failed.
 */
export function ContentGateBox({ subject, state, skeleton, className }: { subject: string; state: GateState; skeleton: SkeletonKind; className?: string }) {
  const t = useT()
  if (state === 'ready' || state === 'none') return null
  if (state === 'loading') return <Skeleton kind={skeleton} className={className} />
  return (
    <div className={cn('rounded-2xl bg-card p-5 text-center shadow-sheet-card', className)} role="status">
      <IconRenderer name={state === 'offline' ? 'download_outlined' : 'search_error_outlined'} width={28} height={28} className="mx-auto text-ink-3" />
      <p className="mt-2 text-[15px] font-black">{t(state === 'offline' ? 'download.offlineTitle' : 'download.loadFailed')}</p>
      {state === 'offline' && <p className="mt-1 text-[13px] text-ink-2">{t('download.offlineText')}</p>}
      {state === 'error' && (
        <button type="button" onClick={() => retryLive(subject)} className="mt-3 h-10 rounded-xl bg-primary px-5 text-sm font-black text-primary-foreground active:scale-[0.97]">
          {t('download.retry')}
        </button>
      )}
    </div>
  )
}

/** A whole page in place of a page whose subject is not here yet. */
export default function ContentGatePage({ subject, state, skeleton }: { subject: string; state: GateState; skeleton: SkeletonKind }) {
  const t = useT()
  return (
    <main className="pb-[calc(env(safe-area-inset-bottom)+7.5rem)] desk:pb-12">
      <PageHeader title={t(`subjects.${subject}`)} />
      <ContentGateBox subject={subject} state={state} skeleton={skeleton} className={skeleton === 'run' ? 'mx-4 mt-4' : 'mx-4 mt-5'} />
    </main>
  )
}
