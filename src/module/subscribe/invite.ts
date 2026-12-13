import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// «ادعُ صديقك»: لكل طالب كود دعوة، وصديقه بيكتبه برسالة الاشتراك على واتساب، ومنعطي الهدية للتنين يدوياً.
// TODO: لما يجي الباك إند، الكود بيجي من حساب الطالب. هلق منطلّعه من رقمه.
export function inviteCode(phone: string | null): string {
  const digits = (phone ?? '').replace(/\D/g, '')
  if (!digits) return 'ZEDNI'
  let h = 7
  for (const d of digits) h = (h * 31 + Number(d)) % 1_679_616 // 36^4
  return `Z${h.toString(36).toUpperCase().padStart(4, '0')}`
}

/** كود الصديق اللي دعا الطالب (بينكتب مرة وبينحفظ، وبيطلع برسالة الاشتراك) */
export const useReferral = create<{ code: string; setCode: (c: string) => void }>()(
  persist((set) => ({ code: '', setCode: (code) => set({ code: code.toUpperCase().trim() }) }), { name: 'miras:referral' }),
)
