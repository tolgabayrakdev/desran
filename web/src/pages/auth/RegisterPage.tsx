import { Link } from 'react-router'
import { AuthFooter, AuthForm, AuthHeader } from '../../components/auth/AuthForm'
import { TextField } from '../../components/ui/TextField'
import { useForm } from '../../hooks/useForm'
import {
  PASSWORD_MIN_LENGTH,
  validateEmail,
  validateNewPassword,
} from '../../lib/validation'
import { register } from '../../services/auth'

export function RegisterPage() {
  const { field, handleSubmit, submitting, formError } = useForm({
    initialValues: { name: '', email: '', password: '' },
    validate: ({ name, email, password }) => ({
      name: name.trim() ? undefined : 'Adını ve soyadını gir.',
      email: validateEmail(email),
      password: validateNewPassword(password),
    }),
    onSubmit: ({ name, email, password }) =>
      register({ name: name.trim(), email: email.trim(), password }),
  })

  return (
    <>
      <title>Hesap oluştur | desran</title>
      <AuthHeader title="Hesap oluştur" />
      <AuthForm
        onSubmit={handleSubmit}
        submitting={submitting}
        submitLabel="Hesap oluştur"
        submittingLabel="Hesap oluşturuluyor…"
        error={formError}
      >
        <TextField {...field('name')} label="Ad soyad" autoComplete="name" />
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
          autoComplete="new-password"
          hint={`En az ${PASSWORD_MIN_LENGTH} karakter.`}
        />
      </AuthForm>
      <AuthFooter>
        Zaten hesabın var mı? <Link to="/login">Giriş yap</Link>
      </AuthFooter>
    </>
  )
}
