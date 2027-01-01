import { useState } from 'react'
import { Link } from 'react-router'
import { AuthFooter, AuthForm, AuthHeader } from '../../components/auth/AuthForm'
import { Button } from '../../components/ui/Button'
import { TextField } from '../../components/ui/TextField'
import { useForm } from '../../hooks/useForm'
import { validateEmail } from '../../lib/validation'
import { requestPasswordReset } from '../../services/auth'

export function ForgotPasswordPage() {
  const [sentTo, setSentTo] = useState<string>()
  const { field, handleSubmit, submitting, formError } = useForm({
    initialValues: { email: '' },
    validate: ({ email }) => ({ email: validateEmail(email) }),
    onSubmit: async ({ email }) => {
      await requestPasswordReset({ email: email.trim() })
      setSentTo(email.trim())
    },
  })

  return (
    <>
      <title>Şifremi unuttum | desran</title>
      {sentTo ? (
        <div role="status">
          {/* Hesabın var olup olmadığını belli etmeyen ifade bilinçli. */}
          <AuthHeader title="E-postanı kontrol et">
            {sentTo} adresine kayıtlı bir hesap varsa şifre sıfırlama bağlantısı
            gönderdik.
          </AuthHeader>
          <Button variant="outline" onClick={() => setSentTo(undefined)}>
            Farklı bir e-posta dene
          </Button>
        </div>
      ) : (
        <>
          <AuthHeader title="Şifreni sıfırla">
            Hesabının e-posta adresini gir, sana sıfırlama bağlantısı gönderelim.
          </AuthHeader>
          <AuthForm
            onSubmit={handleSubmit}
            submitting={submitting}
            submitLabel="Bağlantı gönder"
            submittingLabel="Gönderiliyor…"
            error={formError}
          >
            <TextField
              {...field('email')}
              label="E-posta"
              type="email"
              autoComplete="email"
            />
          </AuthForm>
        </>
      )}
      <AuthFooter>
        <Link to="/login">Giriş ekranına dön</Link>
      </AuthFooter>
    </>
  )
}
