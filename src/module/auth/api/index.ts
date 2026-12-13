import { api } from '@/lib/api'
import { normalizePhone } from '@/lib/phone'
import { TEST_MODE } from '@/lib/test-mode'
import type { LoginValues, RegisterDetailsValues } from '../schema'
import type { Grade, Session } from '../types'

/** مود التيست: جلسة وهمية بدل السيرفر */
const fakeSession = (phone = '', fullName = 'طالب تجريبي', grade: Grade = 'ninth'): Session => ({
  userId: 1,
  accessToken: 'test',
  refreshToken: 'test',
  phone,
  user: { id: 1, fullName: fullName.trim() || 'طالب تجريبي', phone, grade },
})

// العقد مع الباك موثّق بـ docs/backend-auth.md

/** 9XXXXXXXX أو 09XXXXXXXX → +9639XXXXXXXX (اللي بينبعت للباك) */
export const toE164 = (phone: string) => `+963${normalizePhone(phone) ?? ''}`

export const RESEND_SECONDS = 60

export const login = async ({ phone, password }: LoginValues): Promise<Session> => {
  if (TEST_MODE) return fakeSession(phone)
  const { data } = await api.post<Session>('/auth/login/', { phone: toE164(phone), password })
  return data
}

/** بيبعت رمز OTP لرقم جديد. بيرجّع بعد كم ثانية مسموح نعيد الإرسال. */
export const sendOtp = async ({ phone }: { phone: string }): Promise<{ resendIn: number }> => {
  if (TEST_MODE) return { resendIn: RESEND_SECONDS }
  const { data } = await api.post<{ resendIn?: number }>('/auth/otp/send/', { phone: toE164(phone), purpose: 'register' })
  return { resendIn: data?.resendIn ?? RESEND_SECONDS }
}

/** بيتحقق من الرمز وبيرجّع verificationToken للخطوة الأخيرة. */
export const verifyOtp = async ({ phone, code }: { phone: string; code: string }): Promise<{ verificationToken: string }> => {
  if (TEST_MODE) return { verificationToken: 'test' }
  const { data } = await api.post<{ verificationToken: string }>('/auth/otp/verify/', { phone: toE164(phone), code, purpose: 'register' })
  return data
}

export const register = async ({ verificationToken, fullName, grade, password }: RegisterDetailsValues & { verificationToken: string }): Promise<Session> => {
  if (TEST_MODE) return fakeSession('', fullName ?? '', grade ?? 'ninth')
  const { data } = await api.post<Session>('/auth/register/', { verificationToken, fullName: fullName.trim(), grade, password, acceptTerms: true })
  return data
}

/** بيلغي الـ refresh token عالسيرفر. الخروج المحلي ما بيستناه. */
export const logout = async (refreshToken: string | null, accessToken: string | null): Promise<void> => {
  if (TEST_MODE || !refreshToken) return
  const headers = accessToken ? { Authorization: `Bearer ${accessToken}` } : undefined
  await api.post('/auth/logout/', { refreshToken }, { headers }).catch(() => undefined)
}
