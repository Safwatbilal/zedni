import { api } from '@/lib/api'
import { normalizePhone } from '@/lib/phone'
import type { PhoneValues, RegisterDetailsValues } from '../schema'
import { getDeviceToken } from '../store/device-token'
import type { Session, StartResult, VerifyResult } from '../types'

// The backend contract is in docs/zedni-api.md (section 5)

/** The form's "+963 09XXXXXXXX" (any country from the picker) → E.164 +9639XXXXXXXX (what the backend gets) */
export const toE164 = (phone: string) => normalizePhone(phone) ?? ''

export const RESEND_SECONDS = 60

/**
 * First step of both login and register: the phone, plus the device token if there is one.
 * A trusted device for this number gets a session right away; otherwise the backend sends an OTP
 * (same answer for new and registered numbers).
 */
export const start = async ({ phone }: PhoneValues): Promise<StartResult> => {
  const deviceToken = await getDeviceToken()
  const { data } = await api.post<StartResult>('/auth/start/', { phone: toE164(phone), deviceToken: deviceToken || null })
  return data.next === 'otp' ? { next: 'otp', resendIn: data.resendIn ?? RESEND_SECONDS } : data
}

/** Resends the code. Returns the seconds until another resend is allowed. */
export const resendOtp = async ({ phone }: { phone: string }): Promise<{ resendIn: number }> => {
  const { data } = await api.post<{ resendIn?: number }>('/auth/otp/send/', { phone: toE164(phone) })
  return { resendIn: data?.resendIn ?? RESEND_SECONDS }
}

/** Checks the code: an existing account gets a session (with a deviceToken), a new number a verificationToken for the last step. */
export const verifyOtp = async ({ phone, code }: { phone: string; code: string }): Promise<VerifyResult> => {
  const { data } = await api.post<VerifyResult>('/auth/otp/verify/', { phone: toE164(phone), code })
  return data
}

export const register = async ({ verificationToken, fullName, grade }: RegisterDetailsValues & { verificationToken: string }): Promise<Session> => {
  // 201 = account created, 200 = the number got an account meanwhile: both are a signed-in session
  const { data } = await api.post<Session>('/auth/register/', { verificationToken, fullName: fullName.trim().replace(/\s+/g, ' '), grade, acceptTerms: true })
  return data
}

/** «متابعة» in the «جهاز آخر» dialog: ends the other device's session and signs in here. */
export const confirmLogin = async (confirmToken: string): Promise<Session> => {
  const { data } = await api.post<{ next: 'session'; session: Session }>('/auth/confirm/', { confirmToken })
  return data.session
}

/** Revokes the refresh token on the server; the local logout doesn't wait for it. The device token stays (the device stays trusted). */
export const logout = async (refreshToken: string | null, accessToken: string | null): Promise<void> => {
  if (!refreshToken) return
  const headers = accessToken ? { Authorization: `Bearer ${accessToken}` } : undefined
  await api.post('/auth/logout/', { refreshToken }, { headers }).catch(() => undefined)
}
