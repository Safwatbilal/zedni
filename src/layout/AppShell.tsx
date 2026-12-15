import { Outlet } from 'react-router-dom'
import SubjectInfoSheet from '@/module/home/components/SubjectInfo'
import SubscribeSheet from '@/module/subscribe/SubscribeSheet'
import BottomNav from './BottomNav'
import PullToRefresh from './PullToRefresh'
import SideRail from './SideRail'

// إطار الشاشات بعد الدخول: خلفية بيضا والقائمة السفلية
// Responsive: phones unchanged; md+ swaps the bottom nav for the side rail and centres the page in a readable column.
export default function AppShell() {
  return (
    <div className="min-h-dvh bg-cream text-ink md:ps-22">
      <PullToRefresh />
      <div className="app-column">
        <Outlet />
      </div>
      <SideRail />
      <BottomNav />
      <SubscribeSheet />
      <SubjectInfoSheet />
    </div>
  )
}
