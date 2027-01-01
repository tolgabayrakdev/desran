import { useAuth } from '../../hooks/useAuth'

export function HomePage() {
  const { user } = useAuth()

  return (
    <>
      <title>desran</title>
      <h1>Merhaba, {user?.name}</h1>
    </>
  )
}
