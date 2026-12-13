/**
 * مود التيست: الدخول والتسجيل بيمشوا بأي قيم (حتى فاضية) وبلا سيرفر.
 * بيشتغل بس إذا VITE_TEST_MODE=true بالـ .env؛ بلاه كل شي بيرجع طبيعي (فحص الحقول + الـ API).
 */
export const TEST_MODE = import.meta.env.VITE_TEST_MODE === 'true'

/**
 * كل الدروس والمواد مفتوحة كأنو الطالب مشترك بكل شي (للتجربة بس).
 * بيشتغل إذا VITE_UNLOCK_ALL=true بالـ .env؛ لازم يرجع false قبل الإطلاق.
 */
export const UNLOCK_ALL = import.meta.env.VITE_UNLOCK_ALL === 'true'
