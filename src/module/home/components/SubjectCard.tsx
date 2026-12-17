import { useId, type ReactNode } from 'react'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { Link } from 'react-router-dom'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import type { SubjectId } from '../data'
import { subjectCounts } from '../progress'
import type { PriceLine } from '@/module/subscribe/pricing'
import { InfoButton } from './SubjectInfo'

// One subject as a full-width card (home lists, 2026-12-16): cream ground with a light cream ribbon pattern
// (Kadnya-style), the name, how many questions and exercises it holds, the info button, and a bottom line
// given by the list (progress for a subject the student has, price for one they don't). No icon.
// Subjects without content yet are plain white with no counts.
export default function SubjectCard({
  id,
  ready,
  seed,
  children,
  selected,
  onSelect,
  compact,
  className,
}: {
  id: SubjectId
  ready: boolean
  /** Varies the pattern's angle */
  seed: number
  children: ReactNode
  /** Select mode (the subscribe sheet): the card is a toggle with a tick instead of a link with the info button */
  selected?: boolean
  onSelect?: () => void
  /** Small card for the subscribe page's sideways row: name and price only (no counts) */
  compact?: boolean
  className?: string
}) {
  const t = useT()
  const c = ready && !compact ? subjectCounts(id) : null
  const body = (
    <>
      <span className={cn('block font-black', compact ? 'line-clamp-2 text-[15px] leading-tight' : 'truncate text-[17px]')}>{t(`subjects.${id}`)}</span>
      {c && (c.questions > 0 || c.exercises > 0) && (
        <span className={cn('mt-0.5 flex font-bold text-ink-2', compact ? 'flex-col text-[11px]' : 'flex-wrap items-center gap-x-1.5 text-xs')}>
          {c.questions > 0 && <span>{t('home.questionsCount', { count: c.questions })}</span>}
          {!compact && c.questions > 0 && c.exercises > 0 && <span aria-hidden className="size-1 rounded-full bg-ink-3/60" />}
          {c.exercises > 0 && <span>{t('home.exercisesCount', { count: c.exercises })}</span>}
        </span>
      )}
      <span className={cn('block', compact ? 'mt-auto pt-2.5' : 'mt-3')}>{children}</span>
    </>
  )
  return (
    <li
      className={cn(
        'relative isolate overflow-hidden border transition-colors',
        compact ? 'rounded-2xl' : 'rounded-3xl',
        ready ? 'border-promo-edge bg-promo' : 'border-rule bg-card',
        selected && 'border-primary ring-1 ring-primary',
        className,
      )}
    >
      <Ribbons seed={seed} faded={!ready} />
      {onSelect ? (
        <button
          type="button"
          aria-pressed={!!selected}
          disabled={!ready}
          onClick={onSelect}
          className={cn(
            'w-full text-start transition active:scale-[0.98] disabled:opacity-60',
            compact ? 'flex h-full min-h-28 flex-col p-3 pe-9' : 'block p-4 pe-12',
          )}
        >
          {body}
          {ready && (
            <span
              aria-hidden
              className={cn(
                'absolute grid place-items-center rounded-full border-2',
                compact ? 'end-2.5 top-3 size-5' : 'end-4 top-4 size-6',
                selected ? 'border-primary bg-primary text-primary-foreground' : 'border-ink-3/40 bg-card',
              )}
            >
              {selected && <IconRenderer name="tick_outlined" width={14} height={14} />}
            </span>
          )}
        </button>
      ) : (
        <>
          <Link to={`/subject/${id}`} className="block p-4 pe-12 transition active:scale-[0.98]">
            {body}
          </Link>
          <InfoButton id={id} className="absolute end-1.5 top-2.5" />
        </>
      )}
    </li>
  )
}

/**
 * The price in a plain bordered badge; with a discount the old price sits struck beside the new one.
 * stacked (small cards): the badge never wraps, and the old price goes on its own line under it.
 */
export function PriceBadge({ line, stacked }: { line: PriceLine; stacked?: boolean }) {
  const t = useT()
  const off = line.final < line.price
  const old = off && <s className="text-[11px] font-bold text-ink-3">{line.price.toLocaleString('en-US')}</s>
  if (stacked)
    return (
      <span className="flex flex-col items-start gap-0.5">
        <span className="rounded-full border border-rule bg-card px-2.5 py-1 text-xs font-black whitespace-nowrap text-ink">{t('home.price', { price: line.final })}</span>
        {old && <span className="ps-2.5">{old}</span>}
      </span>
    )
  return (
    <span className="inline-flex flex-wrap items-baseline gap-x-1.5 rounded-full border border-rule bg-card px-3 py-1 text-[13px] font-black text-ink">
      {t('home.price', { price: line.final })}
      {old}
    </span>
  )
}

/** Thick flowing strokes fading from orange to nothing; rotated/flipped per card so the list doesn't repeat itself. */
function Ribbons({ seed, faded }: { seed: number; faded: boolean }) {
  const id = useId()
  const rotate = [-8, 6, -14, 10][seed % 4]
  const flip = seed % 2 ? -1 : 1
  return (
    <svg
      aria-hidden
      viewBox="0 0 400 120"
      preserveAspectRatio="xMidYMid slice"
      className={cn('absolute -inset-6 -z-10 h-[calc(100%+3rem)] w-[calc(100%+3rem)]', faded ? 'text-rule' : 'text-promo-edge')}
      style={{ transform: `rotate(${rotate}deg) scaleX(${flip})` }}
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="currentColor" stopOpacity="1" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      <g fill="none" stroke={`url(#${id})`} strokeWidth="22" strokeLinecap="round">
        <path d="M-20 30 C 60 -10, 120 80, 200 35 S 330 5, 420 45" />
        <path d="M-30 105 C 50 60, 140 140, 230 95 S 350 70, 430 115" />
      </g>
    </svg>
  )
}
