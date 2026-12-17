import { Navigate, Outlet } from 'react-router-dom'
import { HOME_PATH } from '@/module/auth/hook'
import { useSessionStatus } from '@/module/auth/store/auth-store'

/**
 * Same as student's guards/public-route.tsx: signed-in students skip the auth screens.
 * Waits for the saved session first (async in the app: Keychain / Keystore), so the login page never flashes.
 */
export function PublicRoute() {
  const status = useSessionStatus()
  if (status === 'loading') return null
  if (status === 'authed') return <Navigate to={HOME_PATH} replace />
  return <Outlet />
}
