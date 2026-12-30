import { Link } from 'react-router'
import { AuthFooter, AuthForm, AuthHeader } from '../../components/auth/AuthForm'
import { TextField } from '../../components/ui/TextField'
import { useForm } from '../../hooks/useForm'
import { validateEmail } from '../../lib/validation'
import { login } from '../../services/auth'

export function LoginPage() {
  const { field, handleSubmit, submitting, formError } = useForm({
    initialValues: { email: '', password: '' },
    validate: ({ email, password }) => ({
      email: validateEmail(email),
      password: password ? undefined : 'Şifreni gir.',
    }),
    onSubmit: ({ email, password }) => login({ email: email.trim(), password }),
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
