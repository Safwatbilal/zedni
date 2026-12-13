import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { useApiFormError } from '@/hooks/use-api-form-error'
import { useT } from '@/lib/i18n'
import { TEST_MODE } from '@/lib/test-mode'
import AuthActions from '@/module/auth/components/AuthActions'
import AuthShell from '@/module/auth/components/AuthShell'
import AuthSwitch from '@/module/auth/components/AuthSwitch'
import PasswordInput from '@/module/auth/components/PasswordInput'
import PhoneInput from '@/module/auth/components/PhoneInput'
import { authBottom, fieldLabel, fieldMessage, linkButton } from '@/module/auth/components/styles'
import Terms from '@/module/auth/components/Terms'
import Title from '@/module/auth/components/Title'
import { useLoginMutation } from '@/module/auth/hook'
import { loginSchema, type LoginValues } from '@/module/auth/schema'

// /auth/login
export default function Login() {
  const t = useT()
  const form = useForm<LoginValues>({
    resolver: TEST_MODE ? undefined : zodResolver(loginSchema),
    defaultValues: { phone: '', password: '' },
    mode: 'onTouched',
  })
  const onError = useApiFormError(form, { 'auth.errors.invalidCredentials': 'password' })
  const login = useLoginMutation({ onError })

  return (
    <AuthShell>
      <Form {...form}>
        <form onSubmit={form.handleSubmit((v) => login.mutate(v))} noValidate className="flex flex-1 flex-col">
          <Title k="auth.login.title" className="mb-5 short:mb-3" />

          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem className="gap-2.5">
                <FormLabel className={fieldLabel}>{t('auth.fields.phone')}</FormLabel>
                <FormControl>
                  <PhoneInput {...field} />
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
                  <PasswordInput autoComplete="current-password" {...field} />
                </FormControl>
                <FormMessage className={fieldMessage} />
              </FormItem>
            )}
          />
          <button type="button" className={`mt-3 self-start text-sm ${linkButton}`}>
            {t('auth.login.forgot')}
          </button>

          <div className={authBottom}>
            <Terms action="auth.login.submit" />
            <AuthActions
              className="mt-4 short:mt-3"
              label="auth.login.submit"
              pendingLabel="auth.login.pending"
              pending={login.isPending}
              disabled={!TEST_MODE && !form.formState.isValid}
            />
            <AuthSwitch question="auth.login.noAccount" action="auth.login.createAccount" to="/auth/register" />
          </div>
        </form>
      </Form>
    </AuthShell>
  )
}
