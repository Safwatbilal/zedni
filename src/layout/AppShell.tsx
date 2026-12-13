import { Outlet } from 'react-router-dom'
import SubjectInfoSheet from '@/module/home/components/SubjectInfo'
import SubscribeSheet from '@/module/subscribe/SubscribeSheet'
import BottomNav from './BottomNav'
import PullToRefresh from './PullToRefresh'

// إطار الشاشات بعد الدخول: خلفية بيضا والقائمة السفلية
export default function AppShell() {
  return (
    <div className="min-h-dvh bg-cream text-ink">
      <PullToRefresh />
      <Outlet />
      <BottomNav />
      <SubscribeSheet />
      <SubjectInfoSheet />
    </div>
  )
}
