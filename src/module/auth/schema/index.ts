import { z } from 'zod'
import { normalizePhone } from '@/lib/phone'
import { GRADES } from '../types'

// الرسائل مفاتيح ترجمة؛ FormMessage بيترجمها.
export const MIN_PASSWORD = 8

const phone = z.string().refine((v) => normalizePhone(v) !== null, 'validation.phoneInvalid')

export const loginSchema = z.object({
  phone,
  password: z.string().min(1, 'validation.passwordRequired'),
})
export type LoginValues = z.infer<typeof loginSchema>

export const registerPhoneSchema = z.object({ phone })
export type RegisterPhoneValues = z.infer<typeof registerPhoneSchema>

export const otpSchema = z.object({
  code: z.string().regex(/^\d{6}$/, 'validation.otpLength'),
})
export type OtpValues = z.infer<typeof otpSchema>

export const registerDetailsSchema = z.object({
  fullName: z.string().trim().min(2, 'validation.nameMin').max(50, 'validation.nameMax'),
  grade: z.enum(GRADES, { message: 'validation.gradeRequired' }),
  password: z.string().min(MIN_PASSWORD, 'validation.passwordMin'),
})
export type RegisterDetailsValues = z.infer<typeof registerDetailsSchema>
