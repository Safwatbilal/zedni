import { api, ApiError } from '@/lib/api'
import { useHomeStore, type Subscription } from '@/module/home/store'

// Activating a subscription with a code: the student pays and messages us on WhatsApp, the team creates a code
// for their phone number in the admin console and sends it. POST /subscriptions/activate/ { code }
//   → 200 all the student's running subscriptions (typing your own code again returns the same)
// Case, spaces, dashes and Arabic digits in the code don't matter (the server cleans it).

/** i18n key of each refusal, shown under the code input */
const ERRORS: Record<string, string> = {
  'store.errors.codeInvalid': 'subscribe.code.invalid', // unknown, cancelled, or made for another number
  'store.errors.codeUsed': 'subscribe.code.used',
  'store.errors.otherGrade': 'subscribe.code.otherGrade',
  'errors.rateLimited': 'subscribe.code.tooMany',
}

export class CodeError extends Error {
  /** 429: seconds before the next try */
  retryAfter?: number
}

/** Returns the subjects this code opened (what wasn't open before). */
export async function activateCode(code: string): Promise<Subscription[]> {
  const before = new Set(useHomeStore.getState().subscriptions.map((s) => `${s.grade}:${s.subject}`))
  try {
    const { data } = await api.post<Subscription[]>('/subscriptions/activate/', { code: code.trim() })
    useHomeStore.getState().setSubscriptions(data)
    const opened = data.filter((s) => !before.has(`${s.grade}:${s.subject}`))
    // Own code typed again: nothing new, show what it opened back then
    return opened.length ? opened : data
  } catch (e) {
    const err = new CodeError(e instanceof ApiError ? (ERRORS[e.code] ?? (e.code === 'errors.network' ? 'subscribe.code.network' : 'subscribe.code.invalid')) : 'subscribe.code.invalid')
    if (e instanceof ApiError) err.retryAfter = e.retryAfter
    throw err
  }
}
