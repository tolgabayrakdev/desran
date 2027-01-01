import { useEffect, useState, type ReactNode } from 'react'
import { AuthContext } from '../../hooks/useAuth'
import { ApiError, tokenStore } from '../../services/api'
import { fetchMe, type Session, type User } from '../../services/auth'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [checking, setChecking] = useState(() => tokenStore.get() !== null)

  useEffect(() => {
    if (!tokenStore.get()) return
    let active = true

    fetchMe()
      .then((data) => {
        if (active) setUser(data.user)
      })
      .catch((error) => {
        // Sunucuya ulaşılamadıysa token kalır; sayfa yenilenince tekrar denenir.
        if (active && error instanceof ApiError && error.status === 401) {
          tokenStore.clear()
        }
      })
      .finally(() => {
        if (active) setChecking(false)
      })

    return () => {
      active = false
    }
  }, [])

  const startSession = (session: Session) => {
    tokenStore.set(session.token)
    setUser(session.user)
  }

  const logout = () => {
    tokenStore.clear()
    setUser(null)
  }

  return (
    <AuthContext value={{ user, checking, startSession, logout }}>
      {children}
    </AuthContext>
  )
}
