import { Suspense } from 'react'
import { Outlet, useLocation } from 'react-router'
import { PageLoader } from '../ui/Loader'
import { Wordmark } from '../ui/Wordmark'
import styles from './AuthLayout.module.css'

export function AuthLayout() {
  const { pathname } = useLocation()

  return (
    <div className={styles.layout}>
      <header className={styles.brand}>
        <Wordmark />
      </header>
      <main className={styles.main}>
        <div className={styles.content}>
          {/* key: geçişte eski sayfa beklemesin, yükleme animasyonu hemen görünsün. */}
          <Suspense key={pathname} fallback={<PageLoader />}>
            <div className={styles.page}>
              <Outlet />
            </div>
          </Suspense>
        </div>
      </main>
    </div>
  )
}
