import { useScrollTop } from '@/hooks/use-scroll-top'
import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { PrivateRoute } from './guards/private-route'
import { PublicRoute } from './guards/public-route'
import { useHardwareBack } from './hooks/use-back-button'
import AppShell from './layout/AppShell'
import Account from './pages/Account'
import Purchases from './pages/Purchases'
import Level from './pages/Level'
import LevelAll from './pages/LevelAll'
import GeoGuide from './pages/GeoGuide'
import Formulas from './pages/Formulas'
import MathPractice, { MathPracticeRun } from './pages/MathPractice'
import LessonExams from './pages/LessonExams'
import ExamRun from './pages/ExamRun'
import Exams from './pages/Exams'
import Home from './pages/Home'
import Lesson from './pages/Lesson'
import LessonSection from './pages/LessonSection'
import Login from './pages/Login'
import Mistakes from './pages/Mistakes'
import MistakesRun from './pages/MistakesRun'
import SciChapter from './pages/SciChapter'
import SciPractice, { SciPracticeRun } from './pages/SciPractice'
import SciUnit from './pages/SciUnit'
import Subject from './pages/Subject'
import Unit from './pages/Unit'
import RegisterDetails from './pages/register/RegisterDetails'
import RegisterPhone from './pages/register/RegisterPhone'
import RegisterVerify from './pages/register/RegisterVerify'

// الروابط:
//   /auth/login                  تسجيل الدخول: الرقم بس (جهاز موثوق بيدخل فوراً)
//   /auth/register               إنشاء حساب: رقم الموبايل
//   /auth/register/verify        رمز التحقق (للدخول والتسجيل)
//   /auth/register/details       الاسم والصف (رقم جديد بس)
//   /home                        الرئيسية (جوّا AppShell مع القائمة السفلية)
//   /subject/:id                 صفحة المادة: الكتب والوحدات
//   /subject/math/unit/:book/:n  دروس الوحدة
//   /subject/:sid/unit/:n        (sid = science أو religion) فصول وحدة العلوم (والتقويم بآخرها)، أو دروس وحدة الدينية
//   /subject/:sid/chapter/:key   دروس الفصل
//   /subject/:sid/practice?units=1,2   تدريب بأسئلة ورقة الفحص (النطاق + البطاقات)
//   /subject/:sid/practice/:q?units=…  بنود سؤال الفحص من النطاق (بشاشة كاملة)
//   /lesson/:id                  الدرس: أقسامه بترتيب الكتاب
//   /lesson/:id/exams            أسئلة الدورات الكاملة على هذا الدرس (بشاشة كاملة)
//   /lesson/:id/:section         قسم واحد للتدريب (بشاشة كاملة بلا القائمة السفلية)
//   /mistakes                    تبويب «صحّح الأخطاء»: أخطاء كل الدروس
//   /level                       تبويب «مستواي»: الدرجة المتوقعة بكل مادة والدروس الضعيفة من كل المواد
//   /subject/math/guide          دليل الهندسة: شو المطلوب ← شو بستعمل
//   /subject/math/formulas       قوانين المساحات والحجوم والمقاطع
//   /subject/math/exams          «الدورات والنماذج» جوّا المادة: النموذج الامتحاني، الدورات كاملة، محاولاتي
//   /subject/math/level          «مستواي» بالرياضيات
//   /exams/run                   النموذج بالوقت (بشاشة كاملة)
//   /exams/paper/:id             دورة كاملة متل ما انطرحت (بشاشة كاملة)
//   /account                     حسابي: اشتراكاتي، تقرير الأهل، ادعُ صديقك، كود الاشتراك
//   /account/purchases           مشترياتي: إيصال لكل كود انفعّل + شروط الكود
//   /subscribe[/code]            رابط لخطوة من صفحة الاشتراك (بتنفتح فوق الرئيسية، module/subscribe/link.ts)
//   /mistakes/run?lesson=…       تصحيح الأخطاء (بشاشة كاملة)؛ بلا lesson = كل الأخطاء
// حالة خطوات التسجيل بـ module/auth/store/register-store.ts
export default function App() {
  useHardwareBack()
  useScrollTop()
  return (
    <Routes>
      {/* Sign-in required: guests go to /auth/login (guards/private-route.tsx); signed-in students skip the auth pages (guards/public-route.tsx) */}
      <Route index element={<Navigate to="/home" replace />} />
      <Route path="auth" element={<PublicRoute />}>
        <Route path="login" element={<Login />} />
        <Route path="register">
          <Route index element={<RegisterPhone />} />
          <Route path="verify" element={<RegisterVerify />} />
          <Route path="details" element={<RegisterDetails />} />
        </Route>
      </Route>
      <Route element={<PrivateRoute />}>
        <Route element={<AppShell />}>
          <Route path="home" element={<Home />} />
          <Route path="subject/:id" element={<Subject />} />
          <Route path="subject/math/unit/:book/:n" element={<Unit />} />
          <Route path="subject/:sid/unit/:n" element={<SciUnit />} />
          <Route path="subject/:sid/chapter/:key" element={<SciChapter />} />
          <Route path="subject/:sid/practice" element={<SciPractice />} />
          <Route path="lesson/:id" element={<Lesson />} />
          <Route path="mistakes" element={<Mistakes />} />
          <Route path="subject/math/exams" element={<Exams />} />
          <Route path="subject/math/level" element={<Level />} />
          <Route path="subject/math/guide" element={<GeoGuide />} />
          <Route path="subject/math/formulas" element={<Formulas />} />
          <Route path="subject/math/practice" element={<MathPractice />} />
          <Route path="level" element={<LevelAll />} />
          <Route path="exams" element={<Navigate to="/subject/math/exams" replace />} />
          <Route path="account" element={<Account />} />
          <Route path="account/purchases" element={<Purchases />} />
          {/* Links to the subscribe page's steps (module/subscribe/link.ts): the page opens over home */}
          <Route path="subscribe/*" element={<Navigate to="/home" replace />} />
        </Route>
        {/* التدريب بشاشة كاملة بلا القائمة السفلية */}
        <Route element={<FullScreen />}>
          <Route path="lesson/:id/exams" element={<LessonExams />} />
          <Route path="subject/:sid/practice/:q" element={<SciPracticeRun />} />
          <Route path="subject/math/practice/:q" element={<MathPracticeRun />} />
          <Route path="lesson/:id/:section" element={<LessonSection />} />
          <Route path="mistakes/run" element={<MistakesRun />} />
          <Route path="exams/run" element={<ExamRun />} />
          <Route path="exams/paper/:id" element={<ExamRun />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/home" replace />} />
    </Routes>
  )
}

/** Full-screen runs: phones unchanged; from tablets up the run sits in the same centred column as the app pages */
function FullScreen() {
  return (
    <div className="min-h-dvh bg-cream">
      <div className="app-column">
        <Outlet />
      </div>
    </div>
  )
}
