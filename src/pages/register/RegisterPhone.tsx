import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { useApiFormError } from '@/hooks/use-api-form-error'
import { useT } from '@/lib/i18n'
import { TEST_MODE } from '@/lib/test-mode'
import AuthActions from '@/module/auth/components/AuthActions'
import AuthShell from '@/module/auth/components/AuthShell'
import AuthSwitch from '@/module/auth/components/AuthSwitch'
import PhoneInput from '@/module/auth/components/PhoneInput'
import { authBottom, fieldHint, fieldLabel, fieldMessage } from '@/module/auth/components/styles'
import Terms from '@/module/auth/components/Terms'
import Title from '@/module/auth/components/Title'
import { useSendOtpMutation } from '@/module/auth/hook'
import { registerPhoneSchema, type RegisterPhoneValues } from '@/module/auth/schema'
import { useRegisterStore } from '@/module/auth/store/register-store'

// /auth/register — الخطوة 1: رقم الموبايل
export default function RegisterPhone() {
  const t = useT()
  const navigate = useNavigate()
  const savedPhone = useRegisterStore((s) => s.phone)
  const form = useForm<RegisterPhoneValues>({
    resolver: TEST_MODE ? undefined : zodResolver(registerPhoneSchema),
    defaultValues: { phone: savedPhone ?? '' },
    mode: 'onTouched',
  })
  const onError = useApiFormError(form, { 'auth.errors.phoneTaken': 'phone' })
  const sendOtp = useSendOtpMutation({ onError, onSuccess: () => navigate('/auth/register/verify') })

  return (
    <AuthShell>
      <Form {...form}>
        <form onSubmit={form.handleSubmit((v) => sendOtp.mutate(v))} noValidate className="flex flex-1 flex-col">
          <Title k="auth.register.phoneTitle" className="mb-5 short:mb-3" />

          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem className="gap-2.5">
                <FormLabel className={fieldLabel}>{t('auth.fields.phone')}</FormLabel>
                <FormControl>
                  <PhoneInput {...field} />
                </FormControl>
                <FormMessage className={fieldMessage}>
                  <span className={fieldHint}>{t('auth.register.smsHint')}</span>
                </FormMessage>
              </FormItem>
            )}
          />

          <div className={authBottom}>
            <Terms action="auth.register.continue" />
            <AuthActions
              className="mt-4 short:mt-3"
              label="auth.register.continue"
              pendingLabel="auth.register.sending"
              pending={sendOtp.isPending}
              disabled={!TEST_MODE && !form.formState.isValid}
            />
            <AuthSwitch question="auth.register.haveAccount" action="auth.register.login" to="/auth/login" />
          </div>
        </form>
      </Form>
    </AuthShell>
  )
}
