import type { ExamPart } from '../religion/exam-parts'

// ورقة فحص اللغة الفرنسية للتاسع (دورة 2026: ساعة ونص، 400 درجة).
// المرجع: research/french-grade9/images (الورقة + سلّم تصحيح أ. منار الحاج يحيى)، منقولة بـ research/french-grade9/exams/paper-2026.md.
// قسم الدرس = جزء واحد من الورقة، رقمه بـ `LessonSection.q` (1 … 6):
//   I Compréhension écrite (150): 1 A صح/غلط (6 × 10)، 2 B المعنى المناسب للكلمة (3 × 10)، 3 C جاوب عن 3 أسئلة من 4 (3 × 20)
//   II Grammaire (150): 4 اختر الجواب الصح (15 × 10)
//   III Expression écrite (100): 5 رتّب النص من 1 لـ 5 (40)، 6 اكتب موضوع من اتنين (50 كلمة على الأقل، 60)

export const FRENCH_PARTS: ExamPart[] = [
  { n: 1, qn: 1, label: 'I – A', title: 'Répondez par « Vrai » ou « Faux »', marks: 60 },
  { n: 2, qn: 1, label: 'I – B', title: 'Choisissez, d’après le texte, le sens convenable de chacun des mots suivants', marks: 30 },
  { n: 3, qn: 1, label: 'I – C', title: 'Répondez à trois questions seulement des questions suivantes', marks: 60 },
  { n: 4, qn: 2, label: 'II', title: 'Grammaire et structures de langue : choisissez la bonne réponse', marks: 150 },
  { n: 5, qn: 3, label: 'III – 29', title: 'Remettez ce texte dans l’ordre de 1 à 5', marks: 40 },
  { n: 6, qn: 3, label: 'III – 30', title: 'Traitez l’un de ces deux sujets (50 mots au minimum)', marks: 60 },
]

/** أجزاء «اختر» اللي بتنخلط بكل زيارة (ترتيب البنود والخيارات) */
export const FRENCH_SHUFFLE = [2, 4]
