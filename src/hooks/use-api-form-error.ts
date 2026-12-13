import type { FieldValues, Path, UseFormReturn } from 'react-hook-form'
import { applyFieldErrors, ApiError } from '@/lib/api'

/**
 * معالج أخطاء الـ API لأي فورم: `fields` من الباك → على حقولها، وغير هيك → خطأ الفورم العام (FormRootMessage).
 * `byCode` بيحط كود معيّن على حقل (مثلاً auth.errors.invalidCredentials → password).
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
