import { zodResolver } from '@hookform/resolvers/zod'
import { useRef } from 'react'
import { useForm } from 'react-hook-form'
import { Navigate, useNavigate } from 'react-router-dom'
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form'
import { useApiFormError } from '@/hooks/use-api-form-error'
import { useT } from '@/lib/i18n'
import { formatPhone, normalizePhone } from '@/lib/phone'
import AuthActions from '@/module/auth/components/AuthActions'
import AuthShell from '@/module/auth/components/AuthShell'
import OtpInput from '@/module/auth/components/OtpInput'
import { authBottom, fieldMessage, linkButton } from '@/module/auth/components/styles'
import Title from '@/module/auth/components/Title'
import { useResendOtpMutation, useVerifyOtpMutation } from '@/module/auth/hook'
import { useClipboardCode } from '@/module/auth/hook/use-clipboard-code'
import { useSecondsUntil } from '@/module/auth/hook/use-seconds-until'
import { otpSchema, type OtpValues } from '@/module/auth/schema'
import { useRegisterStore } from '@/module/auth/store/register-store'

// /auth/register/verify — step 2: the OTP (for login and register)
export default function RegisterVerify() {
  const phone = useRegisterStore((s) => s.phone)
  // Opened directly without a phone → back to step 1
  if (!phone) return <Navigate to="/auth/login" replace />
  return <VerifyForm phone={phone} />
}

function VerifyForm({ phone }: { phone: string }) {
  const t = useT()
  const navigate = useNavigate()
  const resendAt = useRegisterStore((s) => s.resendAt)
  const from = useRegisterStore((s) => s.from)
  const seconds = useSecondsUntil(resendAt)

  const form = useForm<OtpValues>({ resolver: zodResolver(otpSchema), defaultValues: { code: '' }, mode: 'onTouched' })
  const onError = useApiFormError(form, { 'auth.errors.wrongCode': 'code', 'auth.errors.codeExpired': 'code' })
  const verify = useVerifyOtpMutation({ onError })
  const resend = useResendOtpMutation({ onError, onSuccess: () => form.reset({ code: '' }) })

  // Six digits pasted, autofilled or from the clipboard → check right away, no tap on «تأكيد» (typed by hand → the student taps it).
  // The same code is sent once: after a wrong one the student edits it, or taps «تأكيد» to retry.
  const lastSent = useRef<string | null>(null)
  const submit = form.handleSubmit(({ code }) => {
    lastSent.current = code
    verify.mutate({ phone, code })
  })
  const autoSubmit = (code: string) => {
    if (code.length !== 6 || code === lastSent.current || verify.isPending) return
    void submit()
  }
  // Back from WhatsApp with the message copied: fill the code and send it.
  useClipboardCode((code) => {
    form.setValue('code', code, { shouldValidate: true })
    autoSubmit(code)
  })

  const back = () => navigate(from)
  const [resendBefore, resendAfter] = t('auth.register.resendIn').split('{seconds}')

  return (
    <AuthShell>
      <Form {...form}>
        <form onSubmit={submit} noValidate className="flex flex-1 flex-col">
          <Title k="auth.register.otpTitle" />
          <p className="mt-1.5 text-center text-[15px] text-muted-foreground">
            {t('auth.register.otpSent')}{' '}
            <span dir="ltr" className="font-bold text-ink">
              {formatPhone(normalizePhone(phone) ?? phone)}
            </span>
          </p>

          <FormField
            control={form.control}
            name="code"
            render={({ field }) => (
              <FormItem className="mt-2.5">
                <FormControl>
                  <OtpInput
                    {...field}
                    onChange={(code, how) => {
                      field.onChange(code)
                      // Only a code that came in one go (paste, autofill) goes by itself; typed digit by digit, the student taps «تأكيد»
                      if (how === 'filled') autoSubmit(code)
                    }}
                  />
                </FormControl>
                <FormMessage className={`text-center ${fieldMessage}`} />
              </FormItem>
            )}
          />

          <div className="mt-4 text-center text-sm">
            {seconds > 0 ? (
              <span className="text-muted-foreground">
                {resendBefore}
                <span className="font-bold tabular-nums">{seconds}</span>
                {resendAfter}
              </span>
            ) : (
              <button type="button" className={linkButton} onClick={() => resend.mutate({ phone })} disabled={resend.isPending}>
                {t('auth.register.resend')}
              </button>
            )}
          </div>
          {/* The code comes on WhatsApp: a number without WhatsApp gets nothing, and the API can't tell */}
          <p className="mt-1.5 text-center text-xs text-muted-foreground">{t('auth.register.whatsappHint')}</p>
          <button type="button" className={`mt-2 self-center text-sm ${linkButton}`} onClick={back}>
            {t('auth.register.changeNumber')}
          </button>

          <AuthActions
            className={authBottom}
            label="auth.register.confirm"
            pendingLabel="auth.register.verifying"
            pending={verify.isPending}
            disabled={!form.formState.isValid}
            onBack={back}
          />
        </form>
      </Form>
    </AuthShell>
  )
}
