import { Suspense } from 'react'
import { Link, Outlet, useLocation } from 'react-router'
import { useAuth } from '../../hooks/useAuth'
import { PageLoader } from '../ui/Loader'
import { Wordmark } from '../ui/Wordmark'
import styles from './AppLayout.module.css'

export function AppLayout() {
  const { pathname } = useLocation()
  const { logout } = useAuth()

  return (
    <>
      <header className={styles.header}>
        <Link to="/" className={styles.brand}>
          <Wordmark />
        </Link>
        <button type="button" className={styles.logout} onClick={logout}>
          Çıkış yap
        </button>
      </header>
      <main className={styles.main}>
        <Suspense key={pathname} fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
    </>
  )
}
