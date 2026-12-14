import type { FieldValues, Path, UseFormReturn } from 'react-hook-form'
import { applyFieldErrors, ApiError } from '@/lib/api'

/**
 * API error handler for any form: the backend's `fields` go on their inputs, anything else on the form (FormRootMessage).
 * `byCode` puts a given code on a field (e.g. auth.errors.wrongCode → code).
 */
export function useApiFormError<T extends FieldValues>(form: UseFormReturn<T>, byCode: Record<string, Path<T>> = {}) {
  return (error: Error) => {
    const code = error instanceof ApiError ? error.code : 'common.genericError'
    const field = byCode[code]
    if (field) return form.setError(field, { message: code })
    if (applyFieldErrors(error, form.setError)) return
    form.setError('root', { message: code })
  }
}
