import { Navigate, Outlet } from 'react-router-dom'
import { useSessionStatus } from '@/module/auth/store/auth-store'

/**
 * Sign-in is required: every app page sends a guest to /auth/login.
 * Waits for the saved session first (async in the app: Keychain / Keystore), so a signed-in student never sees the login page flash.
 */
export function PrivateRoute() {
  const status = useSessionStatus()
  if (status === 'loading') return null
  if (status === 'guest') return <Navigate to="/auth/login" replace />
  return <Outlet />
}
