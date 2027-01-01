import { useEffect, useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router'
import { AuthFooter, AuthForm, AuthHeader } from '../../components/auth/AuthForm'
import { Alert } from '../../components/ui/Alert'
import { Button } from '../../components/ui/Button'
import { TextField } from '../../components/ui/TextField'
import { useAuth } from '../../hooks/useAuth'
import { useForm } from '../../hooks/useForm'
import { validateCode } from '../../lib/validation'
import { resendCode, verifyEmail } from '../../services/auth'
import styles from './VerifyEmailPage.module.css'

// Sunucu da aynı süre dolmadan yeni kod göndermez.
const RESEND_SECONDS = 60

export function VerifyEmailPage() {
  const { state } = useLocation()
  const email: unknown = state?.email

  // Adres, kayıt veya giriş ekranından gelir; doğrudan açıldıysa bilinmez.
  if (typeof email !== 'string') return <Navigate to="/login" replace />
  return <VerifyEmailForm email={email} />
}

function VerifyEmailForm({ email }: { email: string }) {
  const { startSession } = useAuth()
  const { field, handleSubmit, submitting, formError } = useForm({
    initialValues: { code: '' },
    validate: ({ code }) => ({ code: validateCode(code) }),
    onSubmit: async ({ code }) =>
      startSession(await verifyEmail({ email, code })),
  })

  return (
    <>
      <title>E-postanı onayla | desran</title>
      <AuthHeader title="E-postanı onayla">
        {email} adresine 6 haneli bir kod gönderdik.
      </AuthHeader>
      <AuthForm
        onSubmit={handleSubmit}
        submitting={submitting}
        submitLabel="Onayla"
        submittingLabel="Onaylanıyor…"
        error={formError}
      >
        <TextField
          {...field('code')}
          label="Onay kodu"
          inputMode="numeric"
          autoComplete="one-time-code"
          autoFocus
          hint="Kod 15 dakika geçerli. Gelmediyse spam klasörüne bak."
        />
      </AuthForm>
      <ResendCode email={email} />
      <AuthFooter>
        <Link to="/login">Giriş ekranına dön</Link>
      </AuthFooter>
    </>
  )
}

function ResendCode({ email }: { email: string }) {
  const [remaining, setRemaining] = useState(RESEND_SECONDS)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string>()

  useEffect(() => {
    if (remaining === 0) return
    const timer = setTimeout(() => setRemaining(remaining - 1), 1000)
    return () => clearTimeout(timer)
  }, [remaining])

  const handleClick = async () => {
    setSending(true)
    setError(undefined)
    try {
      await resendCode({ email })
      setRemaining(RESEND_SECONDS)
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Kod gönderilemedi.')
    } finally {
      setSending(false)
    }
  }

  return (
    <div className={styles.resend}>
      {error && <Alert>{error}</Alert>}
      <Button
        variant="outline"
        disabled={remaining > 0}
        loading={sending}
        loadingText="Gönderiliyor…"
        onClick={handleClick}
      >
        {remaining > 0 ? `Yeni kod gönder (${remaining} sn)` : 'Yeni kod gönder'}
      </Button>
    </div>
  )
}
