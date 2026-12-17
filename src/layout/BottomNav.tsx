import { Link, useLocation } from 'react-router-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useKeyboardOpen } from '@/hooks/use-keyboard-open'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { BOTTOM_TABS } from './nav-config'

// Tablets: icon and label side by side, bigger text
const TAB = 'relative flex flex-1 flex-col items-center justify-center gap-0.5 rounded-full text-[10px] font-medium transition-colors md:flex-row md:gap-2 md:text-sm md:font-bold'

// القائمة السفلية: نفس ترتيب student/layout/_components/bottom-nav.tsx بالضبط (حبة زجاج عايمة بعرض 20rem، انكسار، وعدسة برتقالية خفيفة بتنزلق ورا التبويب الحالي).
export default function BottomNav() {
  const t = useT()
  const { pathname } = useLocation()
  const keyboardOpen = useKeyboardOpen()
  const index = BOTTOM_TABS.findIndex((tab) => (tab.match ?? [tab.href]).some((m) => pathname.startsWith(m)))
  const slots = BOTTOM_TABS.length
  if (keyboardOpen) return null

  return (
    <>
      <GlassFilter />
      {/* الصفحة بتتلاشى تحت القائمة */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-[calc(6rem+env(safe-area-inset-bottom))] bg-linear-to-t from-background from-35% via-background/75 to-transparent desk:hidden"
      />
      <nav
        aria-label="primary"
        className="fixed inset-x-0 bottom-[max(1.25rem,calc(env(safe-area-inset-bottom)+0.25rem))] z-40 mx-auto w-[min(20rem,calc(100%-1.5rem))] md:bottom-[max(1.75rem,calc(env(safe-area-inset-bottom)+0.75rem))] md:w-[min(36rem,calc(100%-3rem))] desk:hidden"
      >
        <div className="liquid-glass liquid-glass-refract relative flex h-16 items-stretch rounded-full p-1.5 md:h-[4.5rem] md:shadow-[0_12px_32px_rgb(0_0_0/0.12)]">
          <span
            aria-hidden
            className={cn(
              'absolute inset-y-1.5 rounded-full bg-primary/12 shadow-[inset_0_1px_0_rgb(255_255_255/45%)] ring-1 ring-primary/15 transition-[inset-inline-start,opacity] duration-500 ease-[cubic-bezier(0.34,1.4,0.64,1)]',
              index < 0 && 'opacity-0',
            )}
            style={{
              width: `calc((100% - 0.75rem) / ${slots})`,
              insetInlineStart: `calc(0.375rem + (100% - 0.75rem) / ${slots} * ${Math.max(index, 0)})`,
            }}
          />
          {BOTTOM_TABS.map((tab, i) => {
            const on = i === index
            const inner = (
              <>
                <IconRenderer
                  name={on ? tab.activeIcon : tab.icon}
                  width={22}
                  height={22}
                  className={cn('shrink-0 transition-transform duration-300 md:size-6', on && 'scale-105')}
                />
                <span className="max-w-full truncate">{t(tab.labelKey)}</span>
              </>
            )
            const cls = cn(TAB, on ? 'text-primary' : 'text-muted-foreground')
            // الشاشات اللي لسا ما انبنت: زر بلا رابط
            return tab.ready ? (
              <Link key={tab.key} to={tab.href} aria-current={on ? 'page' : undefined} className={cls}>
                {inner}
              </Link>
            ) : (
              <button key={tab.key} type="button" className={cls}>
                {inner}
              </button>
            )
          })}
        </div>
      </nav>
    </>
  )
}

/** فلتر SVG تبع .liquid-glass-refract (نفس student/components/syreus/glass-filter.tsx) */
function GlassFilter() {
  return (
    <svg aria-hidden className="pointer-events-none absolute size-0" focusable="false">
      <filter id="glass-distortion" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.008 0.008" numOctaves="2" seed="92" result="noise" />
        <feGaussianBlur in="noise" stdDeviation="2" result="blurred" />
        <feDisplacementMap in="SourceGraphic" in2="blurred" scale="28" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  )
}
