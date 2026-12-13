import { useSyncExternalStore } from 'react'

// متصل بالإنترنت؟ التدريب كلو شغّال بلا نت (المحتوى جوّا التطبيق)، بس منبيّن للطالب إنو بلا نت.
const subscribe = (cb: () => void) => {
  window.addEventListener('online', cb)
  window.addEventListener('offline', cb)
  return () => {
    window.removeEventListener('online', cb)
    window.removeEventListener('offline', cb)
  }
}
export const useOnline = () => useSyncExternalStore(subscribe, () => navigator.onLine)
