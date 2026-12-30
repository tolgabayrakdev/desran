import styles from './Wordmark.module.css'

/** Marka yazısı. Boyutunu bulunduğu yerin font-size değerinden alır. */
export function Wordmark() {
  return (
    <span className={styles.wordmark} role="img" aria-label="desran">
      desran
      <span className={styles.mark} />
    </span>
  )
}
