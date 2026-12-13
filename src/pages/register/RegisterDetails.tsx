import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Navigate, useNavigate } from 'react-router-dom'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { useApiFormError } from '@/hooks/use-api-form-error'
import { useT } from '@/lib/i18n'
import { TEST_MODE } from '@/lib/test-mode'
import AuthActions from '@/module/auth/components/AuthActions'
import AuthShell from '@/module/auth/components/AuthShell'
import GradePicker from '@/module/auth/components/GradePicker'
import PasswordInput from '@/module/auth/components/PasswordInput'
import { authBottom, fieldHint, fieldLabel, fieldMessage } from '@/module/auth/components/styles'
import Title from '@/module/auth/components/Title'
import { useRegisterMutation } from '@/module/auth/hook'
import { MIN_PASSWORD, registerDetailsSchema, type RegisterDetailsValues } from '@/module/auth/schema'
import { useRegisterStore } from '@/module/auth/store/register-store'

// /auth/register/details — الخطوة 3: الاسم + الصف + كلمة المرور
export default function RegisterDetails() {
  // التوكن وقت فتح الصفحة: بعد إنشاء الحساب الـ store بيتفضّى، وما بدنا هالشي يرجّعنا لأول خطوة
  const [verificationToken] = useState(() => useRegisterStore.getState().verificationToken)
  // ما بيوصل لهون إلا بعد ما يتأكد الرقم
  if (!verificationToken) return <Navigate to="/auth/register" replace />
  return <DetailsForm verificationToken={verificationToken} />
}

function DetailsForm({ verificationToken }: { verificationToken: string }) {
  const t = useT()
  const navigate = useNavigate()
  const form = useForm<RegisterDetailsValues>({
    resolver: TEST_MODE ? undefined : zodResolver(registerDetailsSchema),
    defaultValues: { fullName: '', grade: undefined, password: '' },
    mode: 'onTouched',
  })
  const onError = useApiFormError(form)
  const register = useRegisterMutation({
    onError: (e) => {
      // التحقق انتهى → يرجع يعيد الرقم
      if ((e as { code?: string }).code === 'auth.errors.verificationExpired') navigate('/auth/register', { replace: true })
      onError(e)
    },
  })

  return (
    <AuthShell>
      <Form {...form}>
        <form onSubmit={form.handleSubmit((v) => register.mutate({ ...v, verificationToken }))} noValidate className="flex flex-1 flex-col">
          <Title k="auth.register.detailsTitle" className="mb-5 short:mb-3" />

          <FormField
            control={form.control}
            name="fullName"
            render={({ field }) => (
              <FormItem className="gap-2.5">
                <FormLabel className={fieldLabel}>{t('auth.fields.name')}</FormLabel>
                <FormControl>
                  <Input variant="paper" autoComplete="name" placeholder={t('auth.fields.namePlaceholder')} {...field} />
                </FormControl>
                <FormMessage className={fieldMessage} />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="grade"
            render={({ field }) => (
              <FormItem className="mt-5 gap-2.5 short:mt-3">
                <FormLabel className={fieldLabel}>{t('auth.fields.grade')}</FormLabel>
                <FormControl>
                  <GradePicker value={field.value} onChange={field.onChange} />
                </FormControl>
                <FormMessage className={fieldMessage} />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem className="mt-5 gap-2.5 short:mt-3">
                <FormLabel className={fieldLabel}>{t('auth.fields.password')}</FormLabel>
                <FormControl>
                  <PasswordInput autoComplete="new-password" {...field} />
                </FormControl>
                <FormMessage className={fieldMessage}>
                  <span className={fieldHint}>{t('auth.register.passwordHint', { count: MIN_PASSWORD })}</span>
                </FormMessage>
              </FormItem>
            )}
          />

          <AuthActions
            className={authBottom}
            label="auth.register.create"
            pendingLabel="auth.register.creating"
            pending={register.isPending}
            disabled={!TEST_MODE && !form.formState.isValid}
            onBack={() => navigate('/auth/register/verify')}
          />
        </form>
      </Form>
    </AuthShell>
  )
}
