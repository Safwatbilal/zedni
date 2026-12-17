import Banners from '@/module/home/components/Banners'
import ExamPlan from '@/module/home/components/ExamPlan'
import GradeSubjects from '@/module/home/components/GradeSubjects'
import HomeHeader from '@/module/home/components/HomeHeader'
import LockedNotice from '@/module/home/components/LockedNotice'
import MySubjects from '@/module/home/components/MySubjects'

// الرئيسية: إعلانات الأدمن ← عدّاد الفحص ← (بلا اشتراك: تنبيه إنه كلشي مقفول) ← موادّي مع التقدّم ← باقي مواد الصف بأسعارها
export default function Home() {
  return (
    <main className="pb-[calc(env(safe-area-inset-bottom)+7.5rem)] desk:pb-12">
      <HomeHeader />
      <Banners />
      <ExamPlan />
      <LockedNotice />
      <MySubjects />
      <GradeSubjects />
    </main>
  )
}
