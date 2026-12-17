import { useEffect, useRef, useState, type TouchEvent } from 'react'
import { createPortal } from 'react-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import type { SubjectId } from '@/module/home/data'
import { useHomeStore } from '@/module/home/store'
import { usePricing, type SolutionPage } from '@/module/subscribe/pricing'
import { dropSolution, keepSolution, usePageSrc } from './solution-cache'

// After the subject's paper, once the team publishes the official exam with its answers
// (backend-ready-subject-exam-and-solution.md): every student of the grade sees it first on the subject page,
// subscribed or not, with our good-luck message. The pages are photos of the paper: one at a time, arrows and swipe
// to move between them, tap to open it full screen and zoom in.

export default function SolutionCard({ subject, className }: { subject: SubjectId; className?: string }) {
  const t = useT()
  const exam = usePricing(useHomeStore((s) => s.grade)).exam(subject)
  // Keep the published pages on the phone (offline); drop them if the solution is taken back
  const urls = exam?.state === 'ended' ? (exam.solution?.pages ?? []).map((p) => p.url).join('\n') : ''
  const known = !!exam
  useEffect(() => {
    if (urls) void keepSolution(subject, urls.split('\n'))
    else if (known) void dropSolution(subject)
  }, [subject, urls, known])
  // The paper started and the solution isn't out yet: say it is coming
  if (exam?.state === 'started')
    return (
      <section className={cn('flex items-center gap-2.5 rounded-3xl border border-rule bg-surface p-4', className)}>
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-soft text-primary ring-1 ring-soft-edge">
          <IconRenderer name="clock_outlined" width={22} height={22} />
        </span>
        <div className="min-w-0 leading-tight">
          <h2 className="text-[16px] font-black">{t('solution.soonTitle')}</h2>
          <p className="mt-1 text-[13px] leading-relaxed text-ink-3">{t('solution.soon')}</p>
        </div>
      </section>
    )
  const pages = exam?.state === 'ended' ? (exam.solution?.pages ?? []) : []
  if (!pages.length) return null
  return (
    <section className={cn('rounded-3xl border border-rule bg-surface p-4', className)}>
      <div className="flex items-center gap-2.5">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-soft text-primary ring-1 ring-soft-edge">
          <IconRenderer name="test_outlined" width={22} height={22} />
        </span>
        <div className="min-w-0 leading-tight">
          <h2 className="text-[17px] font-black">{t('solution.title')}</h2>
          <p className="mt-0.5 text-[13px] text-ink-3">{t('solution.hint')}</p>
        </div>
      </div>
      <p className="mt-3 rounded-2xl bg-soft px-3 py-2.5 text-[14px] leading-relaxed font-bold ring-1 ring-soft-edge">{t('solution.luck')}</p>
      <Pages subject={subject} pages={pages} />
    </section>
  )
}

/** One page at a time, with arrows, swipe and a counter; tap = full screen */
function Pages({ subject, pages }: { subject: SubjectId; pages: SolutionPage[] }) {
  const t = useT()
  const [at, setAt] = useState(0)
  const [full, setFull] = useState(false)
  const i = Math.min(at, pages.length - 1)
  const go = (d: number) => setAt((x) => Math.max(0, Math.min(pages.length - 1, x + d)))
  const swipe = useSwipe(go)

  return (
    <div className="mt-3">
      <button
        type="button"
        onClick={() => setFull(true)}
        aria-label={t('solution.open')}
        className="relative block w-full overflow-hidden rounded-2xl border border-rule bg-sheet-card"
        {...swipe}
      >
        <PageImage subject={subject} page={pages[i]} key={pages[i].url} />
        <span className="absolute end-2 bottom-2 grid size-9 place-items-center rounded-full bg-surface/90 text-ink-2 ring-1 ring-rule">
          <IconRenderer name="expand_outlined" width={18} height={18} />
        </span>
      </button>
      <Pager i={i} n={pages.length} go={go} />
      {full &&
        createPortal(
          <FullView subject={subject} pages={pages} i={i} go={go} onClose={() => setFull(false)} />,
          document.body,
        )}
    </div>
  )
}

/** Next (left in RTL) / previous (right), the page number between them, and a dot per page */
function Pager({ i, n, go, dark }: { i: number; n: number; go: (d: number) => void; dark?: boolean }) {
  const t = useT()
  if (n < 2) return null
  const btn = cn(
    'grid size-11 shrink-0 place-items-center rounded-full transition active:scale-95 disabled:opacity-30',
    dark ? 'bg-white/15 text-white' : 'border border-rule bg-surface text-ink',
  )
  return (
    <div className="mt-3 flex items-center justify-between gap-3">
      <button type="button" className={btn} onClick={() => go(-1)} disabled={i === 0} aria-label={t('solution.prev')}>
        <IconRenderer name="arrow_right_outlined" width={20} height={20} />
      </button>
      <div className="flex min-w-0 flex-col items-center gap-1.5">
        <span className={cn('text-[14px] font-black tabular-nums', dark ? 'text-white' : 'text-ink')}>{t('solution.pageOf', { i: i + 1, n })}</span>
        <span className="flex gap-1.5" aria-hidden>
          {Array.from({ length: n }, (_, k) => (
            <span key={k} className={cn('h-1.5 rounded-full transition-all', k === i ? 'w-4 bg-primary' : cn('w-1.5', dark ? 'bg-white/35' : 'bg-ink/15'))} />
          ))}
        </span>
      </div>
      <button type="button" className={btn} onClick={() => go(1)} disabled={i === n - 1} aria-label={t('solution.next')}>
        <IconRenderer name="arrow_left_outlined" width={20} height={20} />
      </button>
    </div>
  )
}

/** The page keeps its shape (width/height from the backend) and shows a skeleton of that shape until it loads */
function PageImage({ subject, page, zoom }: { subject: SubjectId; page: SolutionPage; zoom?: boolean }) {
  const [loaded, setLoaded] = useState(false)
  const src = usePageSrc(subject, page.url)
  return (
    <span className={cn('relative block', zoom ? 'w-[250%]' : 'w-full')} style={{ aspectRatio: `${page.width} / ${page.height}` }}>
      {!loaded && <span className="absolute inset-0 animate-pulse bg-sheet-card" />}
      <img
        src={src}
        alt=""
        draggable={false}
        onLoad={() => setLoaded(true)}
        className={cn('absolute inset-0 size-full object-contain transition-opacity', loaded ? 'opacity-100' : 'opacity-0')}
      />
    </span>
  )
}

/** Full screen: the page on a dark background, tap to zoom in / out (then drag to move around), same arrows */
function FullView({ subject, pages, i, go, onClose }: { subject: SubjectId; pages: SolutionPage[]; i: number; go: (d: number) => void; onClose: () => void }) {
  const t = useT()
  const [zoom, setZoom] = useState(false)
  const move = (d: number) => {
    setZoom(false)
    go(d)
  }
  const swipe = useSwipe(move)
  return (
    <div className="fixed inset-0 z-[60] flex flex-col bg-ink pt-[env(safe-area-inset-top)] pb-[calc(env(safe-area-inset-bottom)+12px)]">
      <div className="flex items-center justify-between px-4 py-3">
        <span className="text-[15px] font-black text-white">{t('solution.title')}</span>
        <button type="button" onClick={onClose} aria-label={t('solution.close')} className="grid size-10 place-items-center rounded-full bg-white/15 text-white">
          <IconRenderer name="close_outlined" width={20} height={20} />
        </button>
      </div>
      <div className={cn('min-h-0 flex-1', zoom ? 'overflow-auto' : 'flex items-center overflow-hidden')} {...(zoom ? {} : swipe)}>
        <button type="button" onClick={() => setZoom((z) => !z)} className="block w-full" aria-label={t(zoom ? 'solution.zoomOut' : 'solution.zoomIn')}>
          <PageImage subject={subject} page={pages[i]} zoom={zoom} key={pages[i].url} />
        </button>
      </div>
      <div className="px-4">
        <Pager i={i} n={pages.length} go={move} dark />
      </div>
    </div>
  )
}

/** Swipe between pages. RTL: the next page comes from the left, so a finger moving right shows it */
function useSwipe(go: (d: number) => void) {
  const start = useRef<{ x: number; y: number } | null>(null)
  return {
    onTouchStart: (e: TouchEvent) => {
      start.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }
    },
    onTouchEnd: (e: TouchEvent) => {
      const s = start.current
      start.current = null
      if (!s) return
      const dx = e.changedTouches[0].clientX - s.x
      const dy = e.changedTouches[0].clientY - s.y
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx > 0 ? 1 : -1)
    },
  }
}
