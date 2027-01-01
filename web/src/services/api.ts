const TOKEN_KEY = 'desran.token'

export const tokenStore = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (token: string) => localStorage.setItem(TOKEN_KEY, token),
  clear: () => localStorage.removeItem(TOKEN_KEY),
}

export class ApiError extends Error {
  /** HTTP durumu; sunucuya hiç ulaşılamadıysa 0. */
  readonly status: number
  readonly code?: string

  constructor(message: string, status: number, code?: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
  }
}

let sessionExpiredListener: (() => void) | undefined

/** Sunucu oturumu reddettiğinde çağrılır. Aboneliği bırakan fonksiyonu döner. */
export function onSessionExpired(listener: () => void) {
  sessionExpiredListener = listener
  return () => {
    if (sessionExpiredListener === listener) sessionExpiredListener = undefined
  }
}

type ApiResponse<T> = {
  success: boolean
  data?: T
  message?: string
  code?: string
}

export async function api<T = undefined>(
  path: string,
  options: { method?: string; body?: unknown } = {},
): Promise<T> {
  const token = tokenStore.get()
  let response: Response
  try {
    response = await fetch(`/api${path}`, {
      method: options.method ?? 'GET',
      headers: {
        ...(options.body !== undefined && { 'Content-Type': 'application/json' }),
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
    })
  } catch {
    throw new ApiError('Bağlantı kurulamadı. İnternetini kontrol et.', 0)
  }

  const result = (await response.json().catch(() => null)) as ApiResponse<T> | null
  if (!response.ok || !result?.success) {
    // Geç gelen eski bir yanıt, bu sırada açılmış yeni oturumu kapatmamalı.
    if (result?.code === 'SESSION_INVALID' && token === tokenStore.get()) {
      tokenStore.clear()
      sessionExpiredListener?.()
    }
    throw new ApiError(
      result?.message ?? 'Sunucuya ulaşılamıyor. Biraz sonra tekrar dene.',
      response.status,
      result?.code,
    )
  }
  return result.data as T
}
