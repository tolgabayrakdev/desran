import type { FormEventHandler, ReactNode } from 'react'
import { Alert } from '../ui/Alert'
import { Button } from '../ui/Button'
import styles from './AuthForm.module.css'

type AuthHeaderProps = { title: string; children?: ReactNode }

export function AuthHeader({ title, children }: AuthHeaderProps) {
  return (
    <div className={styles.header}>
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </div>
  )
}

type AuthFormProps = {
  onSubmit: FormEventHandler<HTMLFormElement>
  submitting: boolean
  submitLabel: string
  submittingLabel: string
  error?: string
  children: ReactNode
}

export function AuthForm({
  onSubmit,
  submitting,
  submitLabel,
  submittingLabel,
  error,
  children,
}: AuthFormProps) {
  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      {error && <Alert>{error}</Alert>}
      {children}
      <div className={styles.submit}>
        <Button type="submit" loading={submitting} loadingText={submittingLabel}>
          {submitLabel}
        </Button>
      </div>
    </form>
  )
}

export function AuthFooter({ children }: { children: ReactNode }) {
  return <p className={styles.footer}>{children}</p>
}
