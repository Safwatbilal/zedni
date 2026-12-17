// تواصل الطالب معنا على واتساب (الاشتراك، الأسئلة).
// Test number for now (2026-12-16). Later the admin sets it and the app reads it from the backend.
// Format: no + and no spaces, e.g. 9639XXXXXXXX.
export const WHATSAPP_NUMBER = '963939537334'

/** رابط واتساب برسالة جاهزة. بلا رقم: الطالب بيختار لمين يبعت (مشاركة) */
export const waLink = (text: string, number?: string) =>
  `https://wa.me/${number ?? ''}?text=${encodeURIComponent(text)}`
