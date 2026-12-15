import type { ExamPart } from '../religion/exam-parts'

// ورقة فحص اللغة الإنكليزية للتاسع (300 درجة)، نفس الشكل بدورات 2022 و 2022 الاستثنائية و 2023 و 2024.
// المرجع: research/english-grade9/اسئلة_الدورات_للصف_التاسع_حتى_عام_24_بوت_مكتبتي.pdf (الأسئلة + الحلول).
// قسم الدرس = جزء واحد من الورقة، رقمه بـ `LessonSection.q` (1 … 6):
//   1 A نص + اختر (1 – 5)، 2 B نص + صح/غلط (6 – 10)، 3 C اختر: مفردات وقواعد وأصوات (11 – 30)،
//   4 D اسأل عن الكلمات المسطّر تحتها (31 – 34)، 5 E اختر الجزء الغلط (35 – 38)، 6 F اكتب فقرة 50 كلمة.

export const ENGLISH_PARTS: ExamPart[] = [
  { n: 1, qn: 1, label: 'A', title: 'Read the following text then choose the correct answer a, b, c or d', marks: 50 },
  { n: 2, qn: 2, label: 'B', title: 'Read the following text then write if the sentences below are true or false', marks: 50 },
  { n: 3, qn: 3, label: 'C', title: 'Read the following sentences then choose the correct answer a, b, c or d', marks: 100 },
  { n: 4, qn: 4, label: 'D', title: 'Ask about the underlined word(s) in each sentence', marks: 40 },
  { n: 5, qn: 5, label: 'E', title: 'Choose the wrong part in each sentence', marks: 20 },
  { n: 6, qn: 6, label: 'F', title: 'Write a 50-word paragraph about the following topic', marks: 40 },
]

/** أجزاء «اختر» اللي بتنخلط بكل زيارة (ترتيب البنود والخيارات) */
export const ENGLISH_SHUFFLE = [3]
