import type { FieldValues, Path, UseFormReturn } from 'react-hook-form'
import { applyFieldErrors, ApiError } from '@/lib/api'
import { errorText } from '@/lib/error-text'
import { useT } from '@/lib/i18n'

/**
 * API error handler for any form: the backend's `fields` go on their inputs, anything else on the form (FormRootMessage).
 * `byCode` puts a given code on a field (e.g. auth.errors.wrongCode → code).
 * The message is the final text (with `attemptsLeft` / `retryAfter` filled in); FormMessage shows it as is.
 */
export function useApiFormError<T extends FieldValues>(form: UseFormReturn<T>, byCode: Record<string, Path<T>> = {}) {
  const t = useT()
  return (error: Error) => {
    const code = error instanceof ApiError ? error.code : 'common.genericError'
    const message = errorText(t, error)
    const field = byCode[code]
    if (field) return form.setError(field, { message })
    if (applyFieldErrors(error, form.setError)) return
    form.setError('root', { message })
  }
}
