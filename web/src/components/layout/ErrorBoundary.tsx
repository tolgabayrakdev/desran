import { Component, type ErrorInfo, type ReactNode } from 'react'
import { Button } from '../ui/Button'
import styles from './ErrorBoundary.module.css'

type Props = {
  children: ReactNode
  /** Layout dışında, tüm ekranı kaplayan kullanım için. */
  fullPage?: boolean
}

/** İçindeki bir bileşen çökerse veya sayfa kodu inemezse beyaz ekran yerine mesaj gösterir. */
export class ErrorBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: unknown, info: ErrorInfo) {
    console.error(error, info.componentStack)
  }

  render() {
    if (!this.state.failed) return this.props.children

    return (
      <div
        role="alert"
        className={`${styles.screen} ${this.props.fullPage ? styles.fullPage : ''}`}
      >
        <h1>Bir sorun oluştu</h1>
        <p>
          Sayfa açılamadı. İnternet bağlantını kontrol edip sayfayı yenile.
        </p>
        <Button onClick={() => window.location.reload()}>Sayfayı yenile</Button>
      </div>
    )
  }
}
