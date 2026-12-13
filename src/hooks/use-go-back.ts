import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'

/**
 * رجوع حقيقي لورا (متل زر الرجوع)، وإذا ما في شي قبل (فتح الرابط مباشرة) بيروح عـ fallback.
 * إغلاق شاشة الحل/النتيجة كان `navigate(closeTo, { replace: true })`: بيحط صفحة الدرس مكان شاشة الحل،
 * فبيصير الدرس مرتين ورا بعض بالتاريخ والرجوع بعدها بدو كبستين. هلق الإغلاق = رجعة وحدة.
 */
export function useGoBack() {
  const navigate = useNavigate()
  return useCallback(
    (fallback = '/home') => {
      const idx = (window.history.state as { idx?: number } | null)?.idx ?? 0
      if (idx > 0) navigate(-1)
      else navigate(fallback, { replace: true })
    },
    [navigate],
  )
}
