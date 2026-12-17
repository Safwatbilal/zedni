import { useAuthStore } from '@/module/auth/store/auth-store'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Navigate, useNavigate } from 'react-router-dom'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { useApiFormError } from '@/hooks/use-api-form-error'
import { useT } from '@/lib/i18n'
import AuthActions from '@/module/auth/components/AuthActions'
import AuthShell from '@/module/auth/components/AuthShell'
import GradePicker from '@/module/auth/components/GradePicker'
import { authBottom, fieldLabel, fieldMessage } from '@/module/auth/components/styles'
import Title from '@/module/auth/components/Title'
import { useRegisterMutation } from '@/module/auth/hook'
import { registerDetailsSchema, type RegisterDetailsValues } from '@/module/auth/schema'
import { useRegisterStore } from '@/module/auth/store/register-store'

// /auth/register/details — step 3 (new numbers only): name + grade
export default function RegisterDetails() {
  // The token as of opening the page: the store is cleared after the account is created, and that must not send us back to step 1
  const [verificationToken] = useState(() => useRegisterStore.getState().verificationToken)
  // Only reachable once the number is verified
  if (!verificationToken) return <Navigate to="/auth/register" replace />
  return <DetailsForm verificationToken={verificationToken} />
}

function DetailsForm({ verificationToken }: { verificationToken: string }) {
  const t = useT()
  const navigate = useNavigate()
  const form = useForm<RegisterDetailsValues>({
    resolver: zodResolver(registerDetailsSchema),
    defaultValues: { fullName: '', grade: undefined },
    mode: 'onTouched',
  })
  const onError = useApiFormError(form)
  const register = useRegisterMutation({
    onError: (e) => {
      // Verification expired → back to the phone step
      if ((e as { code?: string }).code === 'auth.errors.verificationExpired') navigate(useRegisterStore.getState().from, { replace: true })
      // Another device registered this number at the same moment: log in instead (the login page says why)
      if ((e as { code?: string }).code === 'auth.errors.accountExists') {
        useRegisterStore.getState().reset()
        useAuthStore.setState({ notice: 'accountExists' })
        return navigate('/auth/login', { replace: true })
      }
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

          <AuthActions
            className={authBottom}
            label="auth.register.create"
            pendingLabel="auth.register.creating"
            pending={register.isPending}
            disabled={!form.formState.isValid}
            onBack={() => navigate('/auth/register/verify')}
          />
        </form>
      </Form>
    </AuthShell>
  )
}
