export const GRADES = ['ninth', 'bac-sci', 'bac-lit'] as const
export type Grade = (typeof GRADES)[number]

export interface User {
  id: number
  fullName: string
  phone: string
  grade: Grade
  /** Profile photo URL (512×512 JPEG); null = no photo, the default avatar shows */
  avatar?: string | null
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

/** The device that will be logged out if the student continues (single-device login). */
export type OtherDevice = { platform: 'android' | 'ios' | 'web' | 'other' | string; lastSyncAt: string | null }

/** The account still has a session on another device: ask before ending it (POST /auth/confirm/). */
export type ConfirmLogout = { next: 'confirmLogout'; confirmToken: string; otherDevice: OtherDevice }

/** /auth/start/: a trusted device gets a session, anything else an OTP */
export type StartResult = { next: 'session'; session: Session } | { next: 'otp'; resendIn: number } | ConfirmLogout

/** /auth/otp/verify/: an existing account gets a session, a new number goes on to name and grade */
export type VerifyResult = { next: 'session'; session: Session } | { next: 'register'; verificationToken: string } | ConfirmLogout
