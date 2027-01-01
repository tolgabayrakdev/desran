import styles from './Loader.module.css'

/** Logodaki karenin çizgi üzerinde gidip geldiği küçük animasyon. Rengi currentColor. */
export function Loader() {
  return <span className={styles.loader} aria-hidden="true" />
}

/** Sayfa kodu veya verisi beklenirken içerik alanında gösterilir. */
export function PageLoader() {
  return (
    <div className={styles.page} role="status" aria-label="Yükleniyor">
      <Loader />
    </div>
  )
}
