import { Link } from 'react-router-dom'
import { useT } from '@/lib/i18n'
import { linkButton } from './styles'

/** "No account? Create one" / "Have an account? Log in" (i18n keys) */
export default function AuthSwitch({ question, action, to }: { question: string; action: string; to: string }) {
  const t = useT()
  return (
    <p className="mt-5 text-center text-[15px] text-muted-foreground short:mt-3">
      {t(question)}{' '}
      <Link to={to} className={linkButton}>
        {t(action)}
      </Link>
    </p>
  )
}
