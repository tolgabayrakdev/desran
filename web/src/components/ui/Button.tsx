import type { ComponentProps } from 'react'
import { Loader } from './Loader'
import styles from './Button.module.css'

type ButtonProps = ComponentProps<'button'> & {
  variant?: 'primary' | 'outline'
  loading?: boolean
  loadingText?: string
}

export function Button({
  variant = 'primary',
  loading = false,
  loadingText,
  type = 'button',
  disabled,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={`${styles.button} ${styles[variant]}`}
      disabled={disabled || loading}
    >
      {loading && <Loader />}
      {loading && loadingText ? loadingText : children}
    </button>
  )
}
