import { Outlet, useLocation } from 'react-router-dom'
import SubjectInfoSheet from '@/module/home/components/SubjectInfo'
import SubscribeSheet from '@/module/subscribe/SubscribeSheet'
import { useOpenSubscribeLink } from '@/module/subscribe/link'
import BottomNav from './BottomNav'
import PullToRefresh from './PullToRefresh'
import SideRail from './SideRail'

// إطار الشاشات بعد الدخول: خلفية بيضا والقائمة السفلية
// Responsive: phones and touch tablets keep the bottom nav (wider on tablets); laptops (desk) swap it for the side rail and centres the page in a readable column.
// Pages laid out as a dashboard on tablets get the wide column
const WIDE = ['/home']

export default function AppShell() {
  const { pathname } = useLocation()
  // A subscribe link (zedni.sy/subscribe, …/subscribe/code) opens the page at its step
  useOpenSubscribeLink()
  return (
    <div className="min-h-dvh bg-cream text-ink desk:ps-22">
      <PullToRefresh />
      <div className={WIDE.includes(pathname) ? 'app-column-wide' : 'app-column'}>
        <Outlet />
      </div>
      <SideRail />
      <BottomNav />
      <SubscribeSheet />
      <SubjectInfoSheet />
    </div>
  )
}
