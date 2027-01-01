import { useAuth } from '../../hooks/useAuth'
import { useGreeting } from '../../hooks/useGreeting'
import styles from './HomePage.module.css'

export function HomePage() {
  const { user } = useAuth()
  const greeting = useGreeting()

  return (
    <div className={styles.welcome}>
      <title>desran</title>
      <h1>
        {greeting}, {user?.name}
      </h1>
      <p>desran’a hoş geldin.</p>
    </div>
  )
}
