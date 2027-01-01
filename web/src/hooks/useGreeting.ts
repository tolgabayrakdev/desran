import { useEffect, useState } from 'react'
import { getGreeting } from '../lib/greeting'

/** Sayfa açık kalırsa karşılama, günün saatiyle birlikte değişir. */
export function useGreeting() {
  const [greeting, setGreeting] = useState(() => getGreeting(new Date()))

  useEffect(() => {
    const timer = setInterval(() => setGreeting(getGreeting(new Date())), 60_000)
    return () => clearInterval(timer)
  }, [])

  return greeting
}
