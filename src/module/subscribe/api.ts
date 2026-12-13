import { api } from '@/lib/api'
import { deviceId } from '@/lib/device'
import { TEST_MODE } from '@/lib/test-mode'
import type { SubjectId } from '@/module/home/data'

// تفعيل الاشتراك بكود: الطالب بيدفع وبيحكينا على واتساب، ومنبعتله كود بيفتح المواد.
// الكود بيشتغل **مرة وحدة وعلى جهاز واحد**: أول تفعيل بيربطه بالجهاز، وأي محاولة تانية بتنرفض.
// الباك إند (لسا ما انعمل): POST /subscriptions/activate { code, device }
//   → 200 { subjects, bundle, price }  |  409 code_used (انستعمل قبل)  |  404 code_invalid
// نقل الاشتراك لجهاز جديد: يدوي من عنا (الطالب بيراسلنا على واتساب).
export type Activation = { subjects: SubjectId[]; bundle: boolean; price: number }
export class CodeError extends Error {}

const USED_KEY = 'miras:used-codes' // مود التيست بس: أكواد انستعملت على هالجهاز

export async function activateCode(code: string, wanted: Activation): Promise<Activation> {
  const clean = code.trim().toUpperCase()
  if (TEST_MODE) {
    // أي كود من 6 خانات أو أكتر، بس مرة وحدة
    await new Promise((r) => setTimeout(r, 500))
    if (clean.length < 6) throw new CodeError('invalid')
    const used: string[] = JSON.parse(localStorage.getItem(USED_KEY) ?? '[]')
    if (used.includes(clean)) throw new CodeError('used')
    localStorage.setItem(USED_KEY, JSON.stringify([...used, clean]))
    return wanted
  }
  try {
    const { data } = await api.post<Activation>('/subscriptions/activate', { code: clean, device: deviceId() })
    return data
  } catch (e) {
    const status = (e as { status?: number; response?: { status?: number } }).response?.status ?? (e as { status?: number }).status
    throw new CodeError(status === 409 ? 'used' : 'invalid')
  }
}
