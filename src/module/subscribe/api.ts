import { api } from '@/lib/api'
import { deviceId } from '@/lib/device'
import type { SubjectId } from '@/module/home/data'

// Activating a subscription with a code: the student pays and messages us on WhatsApp, we send a code that unlocks the subjects.
// A code works **once and on one device**: the first activation binds it to the device, any later try is refused.
// Backend (not built yet, not in the Zedni API): POST /subscriptions/activate { code, device }
//   → 200 { subjects, bundle, price }  |  409 code used  |  404 invalid code
// Until it exists every code is answered as invalid. Moving to a new device is manual (via WhatsApp).
export type Activation = { subjects: SubjectId[]; bundle: boolean; price: number }
export class CodeError extends Error {}

export async function activateCode(code: string, _wanted: Activation): Promise<Activation> {
  const clean = code.trim().toUpperCase()
  try {
    const { data } = await api.post<Activation>('/subscriptions/activate', { code: clean, device: deviceId() })
    return data
  } catch (e) {
    const status = (e as { status?: number; response?: { status?: number } }).response?.status ?? (e as { status?: number }).status
    throw new CodeError(status === 409 ? 'used' : 'invalid')
  }
}
