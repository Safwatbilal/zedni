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
}
