import { useEffect, useState } from 'react'

/**
 * Detects whether the on-screen keyboard is open by tracking changes
 * in `window.visualViewport` height (same hook as student). Returns `false`
 * on environments without `visualViewport` support.
 *
 * @param threshold - Minimum height delta (px) to consider the keyboard "open".
 */
export function useKeyboardOpen(threshold = 150): boolean {
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false)

  useEffect(() => {
    const viewport = window.visualViewport
    if (!viewport) return

    const initialHeight = viewport.height

    const handleResize = () => {
      const heightDiff = initialHeight - viewport.height
      setIsKeyboardOpen(heightDiff > threshold)
    }

    viewport.addEventListener('resize', handleResize)
    return () => viewport.removeEventListener('resize', handleResize)
  }, [threshold])

  return isKeyboardOpen
}
