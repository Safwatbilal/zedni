// تواصل الطالب معنا على واتساب (الاشتراك، الأسئلة).
// TODO: رقم مؤقت! حط رقم واتساب SYREUS الحقيقي هون (بلا + وبلا مسافات، متل 9639XXXXXXXX).
export const WHATSAPP_NUMBER = '963900000000'

/** رابط واتساب برسالة جاهزة. بلا رقم: الطالب بيختار لمين يبعت (مشاركة) */
export const waLink = (text: string, number?: string) =>
  `https://wa.me/${number ?? ''}?text=${encodeURIComponent(text)}`
