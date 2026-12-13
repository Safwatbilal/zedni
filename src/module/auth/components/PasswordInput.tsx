import { useState, type ComponentProps } from 'react'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { Input } from '@/components/ui/input'
import { useT } from '@/lib/i18n'

/** حقل كلمة المرور مع زر إظهار/إخفاء. */
export default function PasswordInput(props: ComponentProps<'input'>) {
  const [show, setShow] = useState(false)
  const t = useT()
  return (
    <div className="relative">
      <Input variant="paper" type={show ? 'text' : 'password'} placeholder="••••••••" className="pe-12" {...props} />
      <button
        type="button"
        className="absolute inset-y-0 end-3 my-auto inline-flex h-fit p-1.5 text-muted-foreground"
        onClick={() => setShow((v) => !v)}
        aria-label={show ? t('auth.fields.hidePassword') : t('auth.fields.showPassword')}
      >
        <IconRenderer name={show ? 'eye_invisible_outlined' : 'eye_visible_outlined'} width={22} height={22} />
      </button>
    </div>
  )
}
