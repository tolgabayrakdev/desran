export const PASSWORD_MIN_LENGTH = 8

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateEmail(value: string): string | undefined {
  if (!value.trim()) return 'E-posta adresini gir.'
  if (!EMAIL_PATTERN.test(value.trim())) {
    return 'Geçerli bir e-posta gir, örneğin ad@ornek.com.'
  }
}

export function validateNewPassword(value: string): string | undefined {
  if (!value) return 'Bir şifre belirle.'
  if (value.length < PASSWORD_MIN_LENGTH) {
    return `Şifre en az ${PASSWORD_MIN_LENGTH} karakter olmalı.`
  }
}

export function validateCode(value: string): string | undefined {
  if (!/^\d{6}$/.test(value.replace(/\s/g, ''))) {
    return 'E-postadaki 6 haneli kodu gir.'
  }
}
