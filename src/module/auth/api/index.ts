import { api } from '@/lib/api'
import { normalizePhone } from '@/lib/phone'
import { TEST_MODE } from '@/lib/test-mode'
import type { PhoneValues, RegisterDetailsValues } from '../schema'
import { getDeviceToken } from '../store/device-token'
import type { Grade, Session, StartResult, VerifyResult } from '../types'

/** Test mode: a fake session instead of the server */
const fakeSession = (phone = '', fullName = 'طالب تجريبي', grade: Grade = 'ninth'): Session => ({
  userId: 1,
  accessToken: 'test',
  refreshToken: 'test',
  phone,
  user: { id: 1, fullName: fullName.trim() || 'طالب تجريبي', phone, grade },
})

// The backend contract is in docs/backend-auth.md

/** 9XXXXXXXX or 09XXXXXXXX → +9639XXXXXXXX (what the backend gets) */
export const toE164 = (phone: string) => `+963${normalizePhone(phone) ?? ''}`

export const RESEND_SECONDS = 60

/**
 * First step of both login and register: the phone, plus the device token if there is one.
 * A trusted device for this number gets a session right away; otherwise the backend sends an OTP
 * (same answer for new and registered numbers).
 */
export const start = async ({ phone }: PhoneValues): Promise<StartResult> => {
  if (TEST_MODE) return { next: 'otp', resendIn: RESEND_SECONDS }
  const deviceToken = await getDeviceToken()
  const { data } = await api.post<StartResult>('/auth/start/', { phone: toE164(phone), deviceToken })
  return data.next === 'otp' ? { next: 'otp', resendIn: data.resendIn ?? RESEND_SECONDS } : data
}

/** Resends the code. Returns the seconds until another resend is allowed. */
export const resendOtp = async ({ phone }: { phone: string }): Promise<{ resendIn: number }> => {
  if (TEST_MODE) return { resendIn: RESEND_SECONDS }
  const { data } = await api.post<{ resendIn?: number }>('/auth/otp/send/', { phone: toE164(phone) })
  return { resendIn: data?.resendIn ?? RESEND_SECONDS }
}

/** Checks the code: an existing account gets a session (with a deviceToken), a new number a verificationToken for the last step. */
export const verifyOtp = async ({ phone, code }: { phone: string; code: string }): Promise<VerifyResult> => {
  if (TEST_MODE) return { next: 'register', verificationToken: 'test' }
  const { data } = await api.post<VerifyResult>('/auth/otp/verify/', { phone: toE164(phone), code })
  return data
}

export const register = async ({ verificationToken, fullName, grade }: RegisterDetailsValues & { verificationToken: string }): Promise<Session> => {
  if (TEST_MODE) return fakeSession('', fullName ?? '', grade ?? 'ninth')
  const { data } = await api.post<Session>('/auth/register/', { verificationToken, fullName: fullName.trim(), grade, acceptTerms: true })
  return data
}

/** Revokes the refresh token on the server; the local logout doesn't wait for it. The device token stays (the device stays trusted). */
export const logout = async (refreshToken: string | null, accessToken: string | null): Promise<void> => {
  if (TEST_MODE || !refreshToken) return
  const headers = accessToken ? { Authorization: `Bearer ${accessToken}` } : undefined
  await api.post('/auth/logout/', { refreshToken }, { headers }).catch(() => undefined)
}
