import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { useApiFormError } from '@/hooks/use-api-form-error'
import { useT } from '@/lib/i18n'
import { TEST_MODE } from '@/lib/test-mode'
import AuthActions from '@/module/auth/components/AuthActions'
import AuthShell from '@/module/auth/components/AuthShell'
import AuthSwitch from '@/module/auth/components/AuthSwitch'
import PhoneInput from '@/module/auth/components/PhoneInput'
import { authBottom, fieldLabel, fieldMessage } from '@/module/auth/components/styles'
import Terms from '@/module/auth/components/Terms'
import Title from '@/module/auth/components/Title'
import { useStartMutation } from '@/module/auth/hook'
import { phoneSchema, type PhoneValues } from '@/module/auth/schema'

// /auth/login — phone only: a trusted device goes straight in, otherwise on to the code page
export default function Login() {
  const t = useT()
  const form = useForm<PhoneValues>({
    resolver: TEST_MODE ? undefined : zodResolver(phoneSchema),
    defaultValues: { phone: '' },
    mode: 'onTouched',
  })
  const onError = useApiFormError(form)
  const login = useStartMutation('/auth/login', { onError })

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
