import { Suspense, type ReactNode } from 'react'
import { useLocation } from 'react-router'
import { PageLoader } from '../ui/Loader'
import { ErrorBoundary } from './ErrorBoundary'

/**
 * Layout'ların içerik alanını sarar: sayfa yüklenirken animasyon, açılamazsa hata
 * ekranı gösterir. Layout'un kendisi (menü, marka paneli) yerinde kalır.
 */
export function PageBoundary({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()

  // key: her geçişte animasyon hemen görünür ve önceki sayfanın hatası temizlenir.
  return (
    <ErrorBoundary key={pathname}>
      <Suspense fallback={<PageLoader />}>{children}</Suspense>
    </ErrorBoundary>
  )
}
