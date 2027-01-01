import { Navigate, Outlet } from 'react-router'
import { useAuth } from '../../hooks/useAuth'
import { PageLoader } from '../ui/Loader'

/** Yalnızca giriş yapmış kullanıcılar. */
export function RequireAuth() {
  const { user, checking } = useAuth()
  if (checking) return <PageLoader />
  return user ? <Outlet /> : <Navigate to="/login" replace />
}

/** Yalnızca giriş yapmamış kullanıcılar; oturum açılınca ana ekrana geçer. */
export function GuestOnly() {
  const { user, checking } = useAuth()
  if (checking) return <PageLoader />
  return user ? <Navigate to="/" replace /> : <Outlet />
}
