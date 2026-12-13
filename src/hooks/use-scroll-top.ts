import { useLayoutEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

/**
 * صفحة جديدة بتبلّش من فوق (السكرول عالـ window، وBrowserRouter ما بيرجّعو لحالو).
 * الرجوع (POP) ما منلمسو: المتصفح بيرجّع الصفحة لمحل ما كانت.
 */
export function useScrollTop() {
  const { pathname } = useLocation()
  const type = useNavigationType()
  useLayoutEffect(() => {
    if (type !== 'POP') window.scrollTo(0, 0)
  }, [pathname, type])
}
