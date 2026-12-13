import { useEffect, useState } from 'react'

/** كم ثانية باقية لوقت معيّن (ms)، بتتحدّث كل ثانية. لعدّاد إعادة إرسال الرمز. */
export function useSecondsUntil(at: number) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [at])
  return Math.max(0, Math.ceil((at - now) / 1000))
}
