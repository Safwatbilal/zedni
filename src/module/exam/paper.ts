import type { Item } from '@/module/lesson/types'
import { itemMarks } from '@/module/lesson/types'

// ورقة امتحان بشكل الورقة الرسمية: دورة كاملة متل ما انطرحت (papers/*.ts)، أو نموذج عشوائي بقالب 2026.
//
//   Paper ← أجزاء (أولاً، ثانياً، ثالثاً…) ← أسئلة ← بنود
//
// الجزء ممكن يكون فيه اختيار متل الورقة: «اختر سبعة من تسعة» (choose: 7). الطالب بيشوف الأسئلة وبيختار قبل ما يحل.
// السؤال إله درجته الرسمية (marks)، وبنوده بتنحل ورا بعض (مسألة فيها رسم بالمعلم + حساب = بندين).
// lessons: الدروس اللي بيختبرها السؤال (لـ «مستواي»: وين ضعيف الطالب).

export type PaperQ = {
  /** «السؤال الأول — 3» أو «التمرين الثاني» أو «المسألة الأولى» */
  title: string
  /** درجته الرسمية بالورقة (10، 75، 100…) */
  marks: number
  /** معرّفات الدروس اللي بيختبرها (alg-4-3 …) */
  lessons: string[]
  items: Item[]
  /** بالنموذج العشوائي: من أي دورة إجا السؤال */
  from?: string
}

export type PaperPart = {
  /** متل الورقة: «أولاً — السؤال الأول: اختر الإجابة الصحيحة لسبعة من الأسئلة الآتية» */
  title: string
  /** كم سؤال لازم يحل منهن (بلا = كلهن) */
  choose?: number
  questions: PaperQ[]
}

export type Paper = {
  id: string
  year: number
  /** «دورة 2026» ، «دورة 2019 — دمشق» ، «النموذج الاسترشادي 2026» */
  label: string
  minutes: number
  total: number
  /** ملاحظة صغيرة: من وين الدرجات (سلّم رسمي أو تقدير) */
  note?: string
  parts: PaperPart[]
}

/** درجة السؤال من بنوده: اللي جابه الطالب محوّل لدرجة السؤال الرسمية */
export const questionScore = (q: PaperQ, earned: number) => {
  const max = q.items.reduce((s, it) => s + itemMarks(it), 0)
  return max ? Math.round((earned / max) * q.marks) : 0
}
