import { useId, useState, type ComponentProps, type ReactNode } from 'react'
import styles from './TextField.module.css'

type TextFieldProps = Omit<ComponentProps<'input'>, 'id' | 'className'> & {
  label: string
  error?: string
  hint?: string
  /** Etiketin sağında duran öğe, örneğin "Şifremi unuttum" linki. */
  labelAction?: ReactNode
}

export function TextField({
  label,
  error,
  hint,
  labelAction,
  type = 'text',
  ...props
}: TextFieldProps) {
  const id = useId()
  const [revealed, setRevealed] = useState(false)
  const isPassword = type === 'password'
  const message = error ?? hint

  return (
    <div className={styles.field}>
      <div className={styles.labelRow}>
        <label htmlFor={id}>{label}</label>
        {labelAction}
      </div>
      <div className={styles.control}>
        <input
          {...props}
          id={id}
          type={isPassword && revealed ? 'text' : type}
          className={isPassword ? styles.withToggle : undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={message ? `${id}-message` : undefined}
        />
        {isPassword && (
          <button
            type="button"
            className={styles.toggle}
            aria-label={revealed ? 'Şifreyi gizle' : 'Şifreyi göster'}
            onClick={() => setRevealed((value) => !value)}
          >
            {revealed ? 'Gizle' : 'Göster'}
          </button>
        )}
      </div>
      {message && (
        <p id={`${id}-message`} className={error ? styles.error : styles.hint}>
          {message}
        </p>
      )}
    </div>
  )
}
