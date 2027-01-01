import { Link, Outlet } from 'react-router'
import { useAuth } from '../../hooks/useAuth'
import { PageBoundary } from '../layout/PageBoundary'
import { Wordmark } from '../ui/Wordmark'
import styles from './AppLayout.module.css'

export function AppLayout() {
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
        <PageBoundary>
          <Outlet />
        </PageBoundary>
      </main>
    </>
  )
}
