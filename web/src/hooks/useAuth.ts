import { createContext, use } from 'react'
import type { Session, User } from '../services/auth'

type AuthContextValue = {
  user: User | null
  /** Sayfa açılışında kayıtlı oturum kontrol edilirken true. */
  checking: boolean
  /** Oturum kullanıcı çıkış yapmadan bittiyse true; giriş ekranı bunu açıklar. */
  sessionExpired: boolean
  startSession: (session: Session) => void
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)

export function useAuth() {
  const value = use(AuthContext)
  if (!value) throw new Error('useAuth, AuthProvider içinde kullanılmalı')
  return value
}
