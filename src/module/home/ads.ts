import { useQuery } from '@tanstack/react-query'
import { api } from '@/lib/api'
import { TEST_MODE } from '@/lib/test-mode'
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
  | { type: 'subscribe'; subjects?: SubjectId[]; bundle?: boolean } // بيفتح لوحة الاشتراك
  | { type: 'subject'; subject: SubjectId }
  | { type: 'lesson'; lesson: string }
  | { type: 'page'; path: string } // صفحة داخل التطبيق، مثلاً /exams
  | { type: 'url'; url: string } // رابط برّا (قناة تلغرام، يوتيوب…)
  | { type: 'none' }

export type Ad = {
  id: string
  kind: AdKind
  title: string
  /** سطر واحد تحت العنوان */
  text?: string
  /** نص الزر؛ بلاه «التفاصيل» */
  cta?: string
  /** للخصم */
  discount?: { percent?: number; price?: number; oldPrice?: number }
  /** للموعد: وقت الحدث */
  eventAt?: string
  /** آخر وقت للإعلان: بيختفي بعده، وبالخصم بيظهر «ينتهي بعد…» */
  endsAt?: string
  /** لأي صفوف؛ فاضي = للكل */
  grades?: Grade[]
  target: AdTarget
}

export const AD_ICON: Record<AdKind, iconName> = {
  discount: 'tag_outlined',
  offer: 'gift_outlined',
  new: 'star_outlined',
  event: 'calendar_outlined',
  news: 'announcement_outlined',
}

// أمثلة لحد ما يجي الأدمن (مود التيست بس)
const inDays = (d: number, hour?: number) => {
  const t = new Date(Date.now() + d * 86_400_000)
  if (hour !== undefined) t.setHours(hour, 0, 0, 0)
  return t.toISOString()
}
export const SAMPLE_ADS: Ad[] = [
  {
    id: 'sample-discount',
    kind: 'discount',
    title: 'خصم على باقة كل الموادّ',
    text: 'كل موادّ الصف باشتراك واحد.',
    cta: 'اشترك',
    discount: { percent: 30, price: 105_000, oldPrice: 150_000 },
    endsAt: inDays(3),
    grades: ['ninth'],
    target: { type: 'subscribe', bundle: true },
  },
  {
    id: 'sample-new',
    kind: 'new',
    title: 'نزلت دروس العلوم',
    text: 'أوّل درس مجاني، جرّبه قبل أن تشترك.',
    cta: 'جرّبه الآن',
    grades: ['ninth'],
    target: { type: 'subject', subject: 'science' },
  },
  {
    id: 'sample-event',
    kind: 'event',
    title: 'امتحان تجريبي لكل الصف',
    text: 'ورقة كاملة بوقت الفحص الحقيقي، ونتيجتك مباشرة.',
    cta: 'ادخل',
    eventAt: inDays(5, 18),
    target: { type: 'page', path: '/exams' },
  },
]

export function useAds(grade: Grade) {
  return useQuery({
    queryKey: ['ads', grade],
    queryFn: async (): Promise<Ad[]> => {
      if (TEST_MODE) return SAMPLE_ADS
      const { data } = await api.get<Ad[]>('/ads/', { params: { grade } })
      return data
    },
    staleTime: 5 * 60_000,
    // إذا ما زبط الطلب منخبّي الإعلانات وبس، الرئيسية بتكمل عادي
    retry: 1,
  })
}
