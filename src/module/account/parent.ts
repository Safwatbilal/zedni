import { create } from 'zustand'
import { persist } from 'zustand/middleware'

/** رقم ولي الأمر للتقرير الأسبوعي (بالجهاز، لحد ما يصير بالحساب ويبعته السيرفر لحاله كل أسبوع) */
export const useParent = create<{ phone: string; setPhone: (p: string) => void }>()(
  persist((set) => ({ phone: '', setPhone: (phone) => set({ phone }) }), { name: 'zedni:parent' }),
)
