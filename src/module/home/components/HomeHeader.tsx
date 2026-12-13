import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useOnline } from '@/hooks/use-online'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import { useScrolled } from '@/hooks/use-scrolled'
import { cn } from '@/lib/utils'
import { useAuthStore } from '@/module/auth/store/auth-store'
import { useHomeStore } from '../store'
import GradeSheet from './GradeSheet'

/**
 * تجربة (2026-12-13): صورة واسم تجريبيين لحد ما يرجع الباك إند صورة الطالب.
 * بلا جلسة أو اسم بيطلع الاسم التجريبي (بلا «أهلاً بك»). TODO: الصورة من حساب الطالب، وشيل SAMPLE.
 */
const SAMPLE = { name: 'محمد أحمد', photo: '/avatars/sample.jpg' }

// هيدر الرئيسية متل تطبيقات البنوك (صورة المستخدم بعتها 2026-12-13): بلا لوغو.
// بأول السطر صورة الطالب وجنبها التحية واسمه ← بتفتح «حسابي».
// بالطرف التاني: الصف (تاسع / بكالوريا) بيتقلب، وزر الإشعارات، دواير بإطار رفيع.
// شفاف بأول الصفحة، ووقت السكرول زجاج مغبّش (header-glass)، والخط التحتاني دايماً.
export default function HomeHeader() {
  const t = useT()
  const grade = useHomeStore((s) => s.grade)
  const fullName = useAuthStore((s) => s.fullName)
  const [sheetOpen, setSheetOpen] = useState(false)
  const online = useOnline()
  const scrolled = useScrolled()
  /** في إشعارات جديدة؟ لسا ما في إشعارات (بتجي من الباك إند بعدين) */
  const unread = false

  const first = (fullName?.trim() || SAMPLE.name).split(/\s+/)[0]
  const hour = new Date().getHours()
  const greet = t(hour >= 4 && hour < 12 ? 'home.greetMorning' : 'home.greetEvening')

  return (
    <>
      <header className={cn('app-header justify-between gap-3 text-foreground', scrolled && 'header-glass')}>
        {/* الطالب: صورته والتحية واسمه */}
        <Link to="/account" className="flex min-w-0 items-center gap-2.5 active:opacity-70">
          <img src={SAMPLE.photo} alt="" className="size-10 shrink-0 rounded-full object-cover ring-1 ring-border" />
          <span className="min-w-0 leading-tight">
            <span className="block text-xs text-muted-foreground">{greet}</span>
            <span className="block truncate text-[17px] font-black">{first}</span>
          </span>
        </Link>

        <div className="flex shrink-0 items-center gap-2">
          {/* بلا نت: التدريب شغّال عادي، بس منبيّنلو */}
          {!online && <span className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-bold">{t('home.offline')}</span>}

          {/* قلب الصف: بيفتح قائمة الصفوف */}
          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            aria-haspopup="dialog"
            aria-label={t('home.changeGrade')}
            className="flex h-10 items-center gap-1 rounded-full border border-border bg-background ps-3.5 pe-2.5 text-sm font-bold transition-colors active:bg-muted"
          >
            {t(`grades.${grade}`)}
            <IconRenderer name="caret_down_outlined" className={cn('size-4 text-muted-foreground transition-transform duration-300', sheetOpen && 'rotate-180')} />
          </button>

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

      <GradeSheet open={sheetOpen} onClose={() => setSheetOpen(false)} />
    </>
  )
}
