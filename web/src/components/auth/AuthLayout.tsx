import { Outlet } from 'react-router'
import { PageBoundary } from '../layout/PageBoundary'
import { Wordmark } from '../ui/Wordmark'
import styles from './AuthLayout.module.css'

export function AuthLayout() {
  return (
    <div className={styles.layout}>
      <header className={styles.brand}>
        <Wordmark />
      </header>
      <main className={styles.main}>
        <div className={styles.content}>
          <PageBoundary>
            <div className={styles.page}>
              <Outlet />
            </div>
          </PageBoundary>
        </div>
      </main>
    </div>
  )
}
