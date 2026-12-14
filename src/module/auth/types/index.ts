export const GRADES = ['ninth', 'bac-sci', 'bac-lit'] as const
export type Grade = (typeof GRADES)[number]

export interface User {
  id: number
  fullName: string
  phone: string
  grade: Grade
}

export interface SessionTokens {
  userId: number
  accessToken: string
  refreshToken: string
  phone: string
}

export interface Session extends SessionTokens {
  user: User
  /** Only right after a correct OTP (login or register): makes this device trusted for the account */
  deviceToken?: string
}

/** /auth/start/: a trusted device gets a session, anything else an OTP */
export type StartResult = { next: 'session'; session: Session } | { next: 'otp'; resendIn: number }

/** /auth/otp/verify/: an existing account gets a session, a new number goes on to name and grade */
export type VerifyResult = { next: 'session'; session: Session } | { next: 'register'; verificationToken: string }
