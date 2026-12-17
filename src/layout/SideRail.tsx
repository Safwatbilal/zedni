import { Link, useLocation } from 'react-router-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { BOTTOM_TABS } from './nav-config'

// Laptop/desktop (desk: wide + mouse): floating liquid-glass rail on the start side, same tabs as BottomNav
// (same look as student/layout/_components/icon-rail.tsx). Phones and touch tablets keep BottomNav.
export default function SideRail() {
  const t = useT()
  const { pathname } = useLocation()
  const index = BOTTOM_TABS.findIndex((tab) => (tab.match ?? [tab.href]).some((m) => pathname.startsWith(m)))

  return (
    <nav
      aria-label="primary"
      className="liquid-glass fixed inset-y-0 inset-s-0 z-40 m-2 hidden w-18 flex-col items-center gap-1 rounded-2xl px-1.5 pt-[calc(env(safe-area-inset-top)+0.75rem)] pb-3 shadow-none! desk:flex"
    >
      <div className="flex w-full flex-col gap-0.5">
        {BOTTOM_TABS.map((tab, i) => {
          const on = i === index
          const label = t(tab.labelKey)
          const cls = cn(
            'relative flex min-h-14 w-full flex-col py-1.5 items-center justify-center gap-1 rounded-xl text-[10px] font-medium transition-colors duration-200',
            on ? 'bg-foreground/8 text-primary' : 'text-muted-foreground hover:bg-foreground/5 hover:text-foreground',
          )
          const inner = (
            <>
              {/* Edge pill on the active item */}
              {on && <span aria-hidden className="absolute inset-s-0 top-1/2 h-4 w-0.75 -translate-y-1/2 rounded-full bg-primary" />}
              <IconRenderer name={on ? tab.activeIcon : tab.icon} width={22} height={22} />
              <span className="line-clamp-2 max-w-full px-0.5 text-center leading-tight">{label}</span>
            </>
          )
          return tab.ready ? (
            <Link key={tab.key} to={tab.href} title={label} aria-current={on ? 'page' : undefined} className={cls}>
              {inner}
            </Link>
          ) : (
            <button key={tab.key} type="button" title={label} className={cls}>
              {inner}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
