import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { confirmLogin, logout, register, resendOtp, start, verifyOtp } from '../api'
import { useConfirmLogout } from '../store/confirm-store'
import { flush } from '@/module/progress/sync'
import { setDeviceToken } from '../store/device-token'
import { useAuthStore } from '../store/auth-store'
import { useRegisterStore } from '../store/register-store'
import { GRADES, type Session } from '../types'
import { useHomeStore } from '@/module/home/store'
import { toast } from '@/components/ui/toast'
import { useT } from '@/lib/i18n'

/** Where the student lands after signing in. */
export const HOME_PATH = '/home'

type Options = { onError?: (e: Error) => void }

function useStartSession() {
  const setSession = useAuthStore((s) => s.setSession)
  const qc = useQueryClient()
  return (session: Session) => {
    // A correct OTP: this device is now trusted for this account
    if (session.deviceToken) void setDeviceToken(session.deviceToken)
    // The student's grade decides which content is asked for: take it before anything loads
    if ((GRADES as readonly string[]).includes(session.user.grade)) useHomeStore.getState().setGrade(session.user.grade)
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
  const ask = useConfirmLogout((s) => s.ask)
  const navigate = useNavigate()
  return useMutation({
    mutationFn: start,
    onSuccess: (res, { phone }) => {
      if (res.next === 'session') {
        startSession(res.session)
        navigate(nextPath(), { replace: true })
        return
      }
      // Trusted device, but the account is open on another one: ask first (the sheet in AuthShell)
      if (res.next === 'confirmLogout') return ask({ confirmToken: res.confirmToken, otherDevice: res.otherDevice, next: nextPath() })
      otpSent(phone, res.resendIn, from)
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
  const ask = useConfirmLogout((s) => s.ask)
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
      // Right code, but the account is open on another device: ask first
      if (res.next === 'confirmLogout') return ask({ confirmToken: res.confirmToken, otherDevice: res.otherDevice, next: nextPath() })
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

/**
 * «متابعة» in the «جهاز آخر» sheet: the other device is logged out and this one signs in.
 * After 5 minutes the token is dead (auth.errors.confirmExpired): back to the login page, which says why.
 */
export const useConfirmLoginMutation = () => {
  const startSession = useStartSession()
  const reset = useRegisterStore((s) => s.reset)
  const navigate = useNavigate()
  return useMutation({
    mutationFn: confirmLogin,
    onSuccess: (session) => {
      const next = useConfirmLogout.getState().pending?.next ?? HOME_PATH
      useConfirmLogout.getState().close()
      startSession(session)
      reset()
      navigate(next, { replace: true })
    },
    onError: (e) => {
      if ((e as { code?: string }).code !== 'auth.errors.confirmExpired') return
      useConfirmLogout.getState().close()
      reset()
      useAuthStore.setState({ notice: 'confirmExpired' })
      navigate('/auth/login', { replace: true })
    },
  })
}

/**
 * «تسجيل الخروج». Answers not sent yet get one last try first (they stay on the phone, tied to the student, if it fails).
 * Signing out clears the student's data from the phone (account/clear-student.ts).
 */
export const useLogout = () => {
  const t = useT()
  const qc = useQueryClient()
  const navigate = useNavigate()
  return async () => {
    await Promise.race([flush(), new Promise((r) => setTimeout(r, 4000))])
    const { refreshToken, accessToken, logout: clear } = useAuthStore.getState()
    void logout(refreshToken, accessToken)
    clear()
    qc.clear()
    navigate('/auth/login', { replace: true })
    // Same goodbye as student's sign-out
    toast.success(t('profile.logoutToast'), { description: t('profile.logoutToastHint') })
  }
}
