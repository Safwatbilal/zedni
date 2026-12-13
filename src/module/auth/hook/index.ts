import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { TEST_MODE } from '@/lib/test-mode'
import { login, logout, register, sendOtp, verifyOtp } from '../api'
import { useAuthStore } from '../store/auth-store'
import { useRegisterStore } from '../store/register-store'
import type { Session } from '../types'

/** الصفحة بعد الدخول. لسا ما في رئيسية؛ لما تنعمل بتنحط هون. */
export const HOME_PATH = '/home'

type Options = { onError?: (e: Error) => void }

function useStartSession() {
  const setSession = useAuthStore((s) => s.setSession)
  const qc = useQueryClient()
  return (session: Session) => {
    setSession({ ...session, fullName: session.user.fullName })
    qc.clear()
    qc.setQueryData(['me', session.userId], session.user)
  }
}

/** لوين بعد الدخول: الصفحة اللي طلبت الدخول (?next=)، أو الرئيسية. */
function nextPath() {
  const next = new URLSearchParams(window.location.search).get('next')
  return next && next.startsWith('/') && !next.startsWith('//') ? next : HOME_PATH
}

export const useLoginMutation = (options?: Options) => {
  const start = useStartSession()
  const navigate = useNavigate()
  return useMutation({
    mutationFn: login,
    onSuccess: (session) => {
      start(session)
      navigate(nextPath(), { replace: true })
    },
    onError: (e) => options?.onError?.(e),
  })
}

/** خطوة 1 (وإعادة الإرسال): بيبعت الرمز وبيحفظ الرقم ووقت إعادة الإرسال. */
export const useSendOtpMutation = (options?: Options & { onSuccess?: () => void }) => {
  const otpSent = useRegisterStore((s) => s.otpSent)
  return useMutation({
    mutationFn: sendOtp,
    onSuccess: ({ resendIn }, { phone }) => {
      otpSent(TEST_MODE && !phone ? '0900000000' : phone, resendIn)
      options?.onSuccess?.()
    },
    onError: (e) => options?.onError?.(e),
  })
}

/** خطوة 2: الرمز صح → verificationToken → خطوة 3. */
export const useVerifyOtpMutation = (options?: Options) => {
  const setVerificationToken = useRegisterStore((s) => s.setVerificationToken)
  const navigate = useNavigate()
  return useMutation({
    mutationFn: verifyOtp,
    onSuccess: ({ verificationToken }) => {
      setVerificationToken(verificationToken)
      navigate('/auth/register/details')
    },
    onError: (e) => options?.onError?.(e),
  })
}

/** خطوة 3: إنشاء الحساب = جلسة مباشرة. */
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
