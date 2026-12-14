import { useEffect, useState } from 'react'

/** Seconds left until a time (ms), updated every second. For the resend countdown. */
export function useSecondsUntil(at: number) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [at])
  return Math.max(0, Math.ceil((at - now) / 1000))
}
