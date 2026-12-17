import { Link } from 'react-router-dom'
import { useOnline } from '@/hooks/use-online'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import { useScrolled } from '@/hooks/use-scrolled'
import { cn } from '@/lib/utils'
import { useAuthStore } from '@/module/auth/store/auth-store'

// Home header like banking apps: no logo.
// Start of the row: the student's avatar + greeting + first name → opens "My account".
// No photo from the backend yet: the default avatar (grey silhouette, like Instagram). No sample data.
// Other side: offline chip and notifications. The grade is no longer switchable here (2026-12-16).
// Transparent at the top, frosted glass on scroll (header-glass).
export default function HomeHeader() {
  const t = useT()
  const fullName = useAuthStore((s) => s.fullName)
  const online = useOnline()
  const scrolled = useScrolled()
  /** في إشعارات جديدة؟ لسا ما في إشعارات (بتجي من الباك إند بعدين) */
  const unread = false

  const first = fullName?.trim().split(/\s+/)[0] ?? ''
  const hour = new Date().getHours()
  const greet = t(hour >= 4 && hour < 12 ? 'home.greetMorning' : 'home.greetEvening')

  return (
      <header className={cn('app-header justify-between gap-3 text-foreground', scrolled && 'header-glass')}>
        {/* The student: avatar, greeting and first name */}
        <Link to="/account" className="flex min-w-0 items-center gap-2.5 active:opacity-70">
          <IconRenderer name="avatar_default" width={40} height={40} aria-hidden className="shrink-0 text-[#c7c7c7] dark:text-[#4d4d4a]" />
          <span className="min-w-0 leading-tight">
            <span className={cn('block text-muted-foreground', first ? 'text-xs' : 'text-[17px] font-black text-foreground')}>{greet}</span>
            {first && <span className="block truncate text-[17px] font-black">{first}</span>}
          </span>
        </Link>

        <div className="flex shrink-0 items-center gap-2">
          {/* بلا نت: التدريب شغّال عادي، بس منبيّنلو */}
          {!online && <span className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-bold">{t('home.offline')}</span>}

          {/* الإشعارات: النقطة بس لما في إشعار جديد ما انقرا */}
          <button
            type="button"
            aria-label={t('home.notifications')}
            className="relative grid size-10 place-items-center rounded-full border border-border bg-background text-foreground transition-colors active:bg-muted"
          >
            <IconRenderer name="notification_outlined" className="size-5" />
            {unread && <span className="absolute end-2 top-2 size-2 rounded-full bg-primary ring-2 ring-background" />}
          </button>
        </div>
      </header>
  )
}
