import { useEffect, useState, type ReactNode } from 'react'
import { AuthContext } from '../../hooks/useAuth'
import { onSessionExpired, tokenStore } from '../../services/api'
import { fetchMe, type Session, type User } from '../../services/auth'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [checking, setChecking] = useState(() => tokenStore.get() !== null)
  const [sessionExpired, setSessionExpired] = useState(false)

  useEffect(
    () =>
      onSessionExpired(() => {
        setUser(null)
        setSessionExpired(true)
      }),
    [],
  )

  useEffect(() => {
    if (!tokenStore.get()) return
    let active = true

    fetchMe()
      .then((data) => {
        if (active) setUser(data.user)
      })
      .catch(() => {
        // Geçersiz oturumu api.ts kapatır. Sunucuya ulaşılamadıysa token kalır,
        // sayfa yenilenince tekrar denenir.
      })
      .finally(() => {
        if (active) setChecking(false)
      })

    return () => {
      active = false
    }
  }, [])

  // Sekmeye geri dönünce oturumu kontrol eder; bittiyse ilk işlemde değil hemen anlaşılır.
  const signedIn = user !== null
  useEffect(() => {
    if (!signedIn) return
    const check = () => {
      if (document.visibilityState === 'visible') fetchMe().catch(() => {})
    }
    document.addEventListener('visibilitychange', check)
    return () => document.removeEventListener('visibilitychange', check)
  }, [signedIn])

  const startSession = (session: Session) => {
    tokenStore.set(session.token)
    setUser(session.user)
    setSessionExpired(false)
  }

  const logout = () => {
    tokenStore.clear()
    setUser(null)
    setSessionExpired(false)
  }

  return (
    <AuthContext value={{ user, checking, sessionExpired, startSession, logout }}>
      {children}
    </AuthContext>
  )
}
