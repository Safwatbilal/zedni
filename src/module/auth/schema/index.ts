import { z } from 'zod'
import { normalizePhone } from '@/lib/phone'
import { GRADES } from '../types'

// Messages are i18n keys; FormMessage translates them.
const phone = z.string().refine((v) => normalizePhone(v) !== null, 'validation.phoneInvalid')

/** Login and register share the first step: the phone only (no password) */
export const phoneSchema = z.object({ phone })
export type PhoneValues = z.infer<typeof phoneSchema>

export const otpSchema = z.object({
  code: z.string().regex(/^\d{6}$/, 'validation.otpLength'),
})
export type OtpValues = z.infer<typeof otpSchema>

export const registerDetailsSchema = z.object({
  fullName: z.string().trim().min(2, 'validation.nameMin').max(50, 'validation.nameMax'),
  grade: z.enum(GRADES, { message: 'validation.gradeRequired' }),
})
export type RegisterDetailsValues = z.infer<typeof registerDetailsSchema>
