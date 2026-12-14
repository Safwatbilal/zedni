import { create } from 'zustand'

/**
 * State of the steps phone page → /auth/register/verify → /details (memory only).
 * `phone` is 9XXXXXXXX; `from` is the phone page we came from (login or register), where "change number" goes back;
 * `verificationToken` comes back after the OTP of a new number and is sent with the account creation.
 */
type RegisterStore = {
  phone: string | null
  from: string
  /** When a resend is allowed (ms) */
  resendAt: number
  verificationToken: string | null
  otpSent: (phone: string, resendIn: number, from?: string) => void
  setVerificationToken: (token: string) => void
  reset: () => void
}

export const useRegisterStore = create<RegisterStore>()((set) => ({
  phone: null,
  from: '/auth/login',
  resendAt: 0,
  verificationToken: null,
  otpSent: (phone, resendIn, from) =>
    set((s) => ({ phone, from: from ?? s.from, resendAt: Date.now() + resendIn * 1000, verificationToken: null })),
  setVerificationToken: (verificationToken) => set({ verificationToken }),
  reset: () => set({ phone: null, from: '/auth/login', resendAt: 0, verificationToken: null }),
}))
