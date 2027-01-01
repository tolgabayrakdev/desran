import type { ReactNode } from 'react'
import styles from './Alert.module.css'

type AlertProps = { tone?: 'danger' | 'info'; children: ReactNode }

export function Alert({ tone = 'danger', children }: AlertProps) {
  return (
    <p
      role={tone === 'danger' ? 'alert' : 'status'}
      className={`${styles.alert} ${styles[tone]}`}
    >
      {children}
    </p>
  )
}
