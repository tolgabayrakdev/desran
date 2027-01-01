import { useState } from 'react'
import { Link, useLocation } from 'react-router'
import { AuthFooter, AuthForm, AuthHeader } from '../../components/auth/AuthForm'
import { TextField } from '../../components/ui/TextField'
import { useAuth } from '../../hooks/useAuth'
import { useForm } from '../../hooks/useForm'
import { PASSWORD_MIN_LENGTH, validateNewPassword } from '../../lib/validation'
import { resetPassword } from '../../services/auth'

export function ResetPasswordPage() {
  const { hash } = useLocation()
  const token = new URLSearchParams(hash.slice(1)).get('token')
  const { logout } = useAuth()
  const [done, setDone] = useState(false)
  const { field, handleSubmit, submitting, formError } = useForm({
    initialValues: { password: '' },
    validate: ({ password }) => ({ password: validateNewPassword(password) }),
    onSubmit: async ({ password }) => {
      await resetPassword({ token: token ?? '', password })
      // Şifre değişince sunucu tüm eski oturumları kapatır.
      logout()
      setDone(true)
    },
  })

  if (done) {
    return (
      <div role="status">
        <title>Şifren değişti | desran</title>
        <AuthHeader title="Şifren değişti">
          Artık yeni şifrenle giriş yapabilirsin.
        </AuthHeader>
        <Link to="/login">Giriş yap</Link>
      </div>
    )
  }

  return (
    <>
      <title>Yeni şifre belirle | desran</title>
      {token ? (
        <>
          <AuthHeader title="Yeni şifre belirle" />
          <AuthForm
            onSubmit={handleSubmit}
            submitting={submitting}
            submitLabel="Şifreyi değiştir"
            submittingLabel="Değiştiriliyor…"
            error={formError}
          >
            <TextField
              {...field('password')}
              label="Yeni şifre"
              type="password"
              autoComplete="new-password"
              hint={`En az ${PASSWORD_MIN_LENGTH} karakter.`}
            />
          </AuthForm>
        </>
      ) : (
        <AuthHeader title="Bağlantı eksik">
          E-postadaki bağlantıyı olduğu gibi aç veya yeni bir bağlantı iste.
        </AuthHeader>
      )}
      <AuthFooter>
        <Link to="/forgot-password">Yeni bağlantı iste</Link>
      </AuthFooter>
    </>
  )
}
