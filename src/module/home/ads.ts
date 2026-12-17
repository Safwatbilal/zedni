import { useQuery } from '@tanstack/react-query'
import { api } from '@/lib/api'
import type { iconName } from '@/assets/icons/iconRenderer/types'
import type { Grade } from '@/module/auth/types'
import type { SubjectId } from './data'

// إعلانات الرئيسية: بتجي من لوحة الأدمن. كل إعلان إلو نوع ونص ووجهة (بلا صور).
// الباك إند (لسا ما انعمل): GET /ads/?grade=<grade> → Ad[] (بس الفعّالة، مرتّبة). العقد كامل بـ docs/backend-ads.md

/** نوع الإعلان: بيحدد الشارة وشو بيظهر بكعب التذكرة (النسبة، التاريخ، أو أيقونة) */
export type AdKind =
  | 'discount' // خصم: نسبة و/أو سعر جديد مع القديم مشطوب، وعدّاد لآخر يوم
  | 'offer' // عرض: باقة أو شي مجاني، بلا نسبة
  | 'new' // جديد: مادة أو دروس أو ميزة نزلت
  | 'event' // موعد: جلسة مباشرة، مسابقة، اختبار تجريبي… بتاريخه
  | 'news' // خبر: إعلان من الوزارة، تغيير بمواعيد الفحص…

/** وين بياخد الطالب لما يكبس */
export type AdTarget =
  | { type: 'subscribe'; subjects?: SubjectId[]; bundle?: boolean } // opens the subscribe sheet; `bundle` (old ads) = every subject of the grade
  | { type: 'subject'; subject: SubjectId }
  | { type: 'lesson'; lesson: string }
  | { type: 'page'; path: string } // صفحة داخل التطبيق، مثلاً /exams
  | { type: 'url'; url: string } // رابط برّا (قناة تلغرام، يوتيوب…)
  | { type: 'none' }

export type Ad = {
  id: number
  kind: AdKind
  title: string
  /** سطر واحد تحت العنوان */
  text?: string
  /** نص الزر؛ بلاه «التفاصيل» */
  cta?: string
  /** kind=discount: the discount it announces. The card shows the admin's text; `endsAt` is the discount's end */
  discountId?: number
  /** للموعد: وقت الحدث */
  eventAt?: string
  /** آخر وقت للإعلان: بيختفي بعده، وبالخصم بيظهر «ينتهي بعد…» */
  endsAt?: string
  /** لأي صفوف؛ فاضي = للكل */
  grades?: Grade[]
  target: AdTarget
  /**
   * 'html' = the admin designed the look in HTML + Tailwind; `css` is that HTML's classes, already
   * compiled by the admin console. Missing = 'card' (the ticket card from the fields above).
   */
  design?: 'card' | 'html'
  html?: string
  css?: string
}

export const AD_ICON: Record<AdKind, iconName> = {
  discount: 'tag_outlined',
  offer: 'gift_outlined',
  new: 'star_outlined',
  event: 'calendar_outlined',
  news: 'announcement_outlined',
}

// The last list the server sent is kept on the device, so on launch the home page already knows whether
// there are ads: no grey placeholder that then vanishes, and no ad popping in and pushing the page (2026-12-16)
const cacheKey = (grade: Grade) => `zedni:ads:${grade}`
const readCache = (grade: Grade): Ad[] | undefined => {
  try {
    const raw = localStorage.getItem(cacheKey(grade))
    return raw ? (JSON.parse(raw) as Ad[]) : undefined
  } catch {
    return undefined
  }
}

export function useAds(grade: Grade) {
  return useQuery({
    queryKey: ['ads', grade],
    queryFn: async (): Promise<Ad[]> => {
      const { data } = await api.get<Ad[]>('/ads/', { params: { grade } })
      try {
        localStorage.setItem(cacheKey(grade), JSON.stringify(data))
      } catch {
        // storage full: the next launch just waits for the server
      }
      return data
    },
    // The saved list shows at once, and is refreshed from the server straight away (updatedAt 0 = stale)
    initialData: () => readCache(grade),
    initialDataUpdatedAt: 0,
    staleTime: 5 * 60_000,
    // A failed request (the endpoint isn't on the backend yet) only hides the ads; home works as usual
    retry: 1,
  })
}
