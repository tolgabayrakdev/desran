import { Link, useNavigate } from 'react-router'
import { AuthFooter, AuthForm, AuthHeader } from '../../components/auth/AuthForm'
import { TextField } from '../../components/ui/TextField'
import { useAuth } from '../../hooks/useAuth'
import { useForm } from '../../hooks/useForm'
import { validateEmail } from '../../lib/validation'
import { ApiError } from '../../services/api'
import { login } from '../../services/auth'

export function LoginPage() {
  const navigate = useNavigate()
  const { startSession } = useAuth()
  const { field, handleSubmit, submitting, formError } = useForm({
    initialValues: { email: '', password: '' },
    validate: ({ email, password }) => ({
      email: validateEmail(email),
      password: password ? undefined : 'Şifreni gir.',
    }),
    onSubmit: async (values) => {
      const email = values.email.trim()
      try {
        startSession(await login({ email, password: values.password }))
      } catch (error) {
        if (!(error instanceof ApiError) || error.code !== 'EMAIL_NOT_VERIFIED') {
          throw error
        }
        await navigate('/verify-email', { state: { email } })
      }
    },
  })

  return (
    <>
      <title>Giriş yap | desran</title>
      <AuthHeader title="Giriş yap" />
      <AuthForm
        onSubmit={handleSubmit}
        submitting={submitting}
        submitLabel="Giriş yap"
        submittingLabel="Giriş yapılıyor…"
        error={formError}
      >
        <TextField
          {...field('email')}
          label="E-posta"
          type="email"
          autoComplete="email"
        />
        <TextField
          {...field('password')}
          label="Şifre"
          type="password"
          autoComplete="current-password"
          labelAction={<Link to="/forgot-password">Şifremi unuttum</Link>}
        />
      </AuthForm>
      <AuthFooter>
        Hesabın yok mu? <Link to="/register">Hesap oluştur</Link>
      </AuthFooter>
    </>
  )
}
