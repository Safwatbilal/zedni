import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { TEST_MODE } from '@/lib/test-mode'
import { logout, register, resendOtp, start, verifyOtp } from '../api'
import { setDeviceToken } from '../store/device-token'
import { useAuthStore } from '../store/auth-store'
import { useRegisterStore } from '../store/register-store'
import type { Session } from '../types'

/** Where the student lands after signing in. */
export const HOME_PATH = '/home'

type Options = { onError?: (e: Error) => void }

function useStartSession() {
  const setSession = useAuthStore((s) => s.setSession)
  const qc = useQueryClient()
  return (session: Session) => {
    // A correct OTP: this device is now trusted for this account
    if (session.deviceToken) void setDeviceToken(session.deviceToken)
    setSession({ ...session, fullName: session.user.fullName })
    qc.clear()
    qc.setQueryData(['me', session.userId], session.user)
  }
}

/** Where to go after signing in: the page that asked for it (?next=), or home. */
function nextPath() {
  const next = new URLSearchParams(window.location.search).get('next')
  return next && next.startsWith('/') && !next.startsWith('//') ? next : HOME_PATH
}

/**
 * Step 1 (login or register page): the phone.
 * A trusted device goes straight in; otherwise an OTP was sent → the code page.
 * `from` is the current page, where "change number" goes back.
 */
export const useStartMutation = (from: string, options?: Options) => {
  const startSession = useStartSession()
  const otpSent = useRegisterStore((s) => s.otpSent)
  const navigate = useNavigate()
  return useMutation({
    mutationFn: start,
    onSuccess: (res, { phone }) => {
      if (res.next === 'session') {
        startSession(res.session)
        navigate(nextPath(), { replace: true })
        return
      }
      otpSent(TEST_MODE && !phone ? '0900000000' : phone, res.resendIn, from)
      navigate('/auth/register/verify')
    },
    onError: (e) => options?.onError?.(e),
  })
}

/** Resend from the code page. */
export const useResendOtpMutation = (options?: Options & { onSuccess?: () => void }) => {
  const otpSent = useRegisterStore((s) => s.otpSent)
  return useMutation({
    mutationFn: resendOtp,
    onSuccess: ({ resendIn }, { phone }) => {
      otpSent(phone, resendIn)
      options?.onSuccess?.()
    },
    onError: (e) => options?.onError?.(e),
  })
}

/** Step 2: correct code → an existing account goes in; a new number gets a verificationToken → step 3. */
export const useVerifyOtpMutation = (options?: Options) => {
  const startSession = useStartSession()
  const setVerificationToken = useRegisterStore((s) => s.setVerificationToken)
  const reset = useRegisterStore((s) => s.reset)
  const navigate = useNavigate()
  return useMutation({
    mutationFn: verifyOtp,
    onSuccess: (res) => {
      if (res.next === 'session') {
        startSession(res.session)
        navigate(nextPath(), { replace: true })
        reset()
        return
      }
      setVerificationToken(res.verificationToken)
      navigate('/auth/register/details')
    },
    onError: (e) => options?.onError?.(e),
  })
}

/** Step 3: creating the account starts the session. */
export const useRegisterMutation = (options?: Options) => {
  const start = useStartSession()
  const reset = useRegisterStore((s) => s.reset)
  const navigate = useNavigate()
  return useMutation({
    mutationFn: register,
    onSuccess: (session) => {
      start(session)
      navigate(nextPath(), { replace: true })
      reset()
    },
    onError: (e) => options?.onError?.(e),
  })
}

export const useLogout = () => {
  const qc = useQueryClient()
  const navigate = useNavigate()
  return () => {
    const { refreshToken, accessToken, logout: clear } = useAuthStore.getState()
    void logout(refreshToken, accessToken)
    clear()
    qc.clear()
    navigate('/auth/login', { replace: true })
  }
}
