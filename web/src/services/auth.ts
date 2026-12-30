/*
 * GEÇİCİ: backend auth endpoint'leri hazır olunca bu fonksiyonların içi gerçek
 * isteklerle değiştirilecek. Ekranlar yalnızca bu imzaları bilir.
 */
export type LoginInput = { email: string; password: string }
export type RegisterInput = { name: string; email: string; password: string }
export type ForgotPasswordInput = { email: string }

const NOT_CONNECTED = 'Sunucu bağlantısı henüz kurulmadı.'

const delay = () => new Promise((resolve) => setTimeout(resolve, 600))

export async function login(_input: LoginInput): Promise<void> {
  await delay()
  throw new Error(NOT_CONNECTED)
}

export async function register(_input: RegisterInput): Promise<void> {
  await delay()
  throw new Error(NOT_CONNECTED)
}

/** E-posta göndermez; onay ekranı görülebilsin diye başarılı döner. */
export async function requestPasswordReset(
  _input: ForgotPasswordInput,
): Promise<void> {
  await delay()
}
