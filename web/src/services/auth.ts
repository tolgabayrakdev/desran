import { api } from './api'

export type User = { id: string; name: string; email: string }
export type Session = { token: string; user: User }

const post = <T = undefined>(path: string, body: unknown) =>
  api<T>(`/auth${path}`, { method: 'POST', body })

export const register = (input: {
  name: string
  email: string
  password: string
}) => post('/register', input)

export const login = (input: { email: string; password: string }) =>
  post<Session>('/login', input)

export const verifyEmail = (input: { email: string; code: string }) =>
  post<Session>('/verify-email', input)

export const resendCode = (input: { email: string }) =>
  post('/resend-code', input)

export const requestPasswordReset = (input: { email: string }) =>
  post('/forgot-password', input)

export const resetPassword = (input: { token: string; password: string }) =>
  post('/reset-password', input)

export const fetchMe = () => api<{ user: User }>('/auth/me')
