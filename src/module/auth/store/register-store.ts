import { create } from 'zustand'

/**
 * حالة خطوات التسجيل بين /auth/register → /verify → /details (بالذاكرة بس).
 * phone بصيغة 9XXXXXXXX؛ verificationToken بيرجع من الباك بعد OTP وبينبعت مع إنشاء الحساب.
 */
type RegisterStore = {
  phone: string | null
  /** وقت ما بيصير مسموح نعيد إرسال الرمز (ms) */
  resendAt: number
  verificationToken: string | null
  otpSent: (phone: string, resendIn: number) => void
  setVerificationToken: (token: string) => void
  reset: () => void
}

export const useRegisterStore = create<RegisterStore>()((set) => ({
  phone: null,
  resendAt: 0,
  verificationToken: null,
  otpSent: (phone, resendIn) => set({ phone, resendAt: Date.now() + resendIn * 1000, verificationToken: null }),
  setVerificationToken: (verificationToken) => set({ verificationToken }),
  reset: () => set({ phone: null, resendAt: 0, verificationToken: null }),
}))
