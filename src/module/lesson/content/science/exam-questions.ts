import type { Item } from '../../types'

// أسئلة النموذج الاسترشادي 2026 لعلم الأحياء (ساعتان، 200 درجة) بترتيبها.
// أقسام كل درس علوم = هالأسئلة (اللي إلها بنود بالدرس)، ونفسها على مستوى الوحدة والكتاب.
// الأنواع اللي مو بالنموذج (صح/غلط، أكمل، عدّد، عرّف، سمِّ) عم تتحوّل بالداتا؛ لحد ما تخلص بتنعرض بأقرب سؤال.

export type ExamQuestion = {
  n: number
  /** نص السؤال متل الورقة */
  title: string
  /** درجته بالنموذج */
  marks: number
  test: (it: Item) => boolean
}

export const EXAM_QUESTIONS: ExamQuestion[] = [
  { n: 1, title: 'اختر الإجابة الصحيحة في كلٍّ ممّا يأتي', marks: 60, test: (it) => it.kind === 'mcq' || it.kind === 'tf' || it.kind === 'complete' },
  { n: 2, title: 'الرسمة: ضع المسمّى المناسب بجانب كلّ رقم', marks: 8, test: (it) => it.kind === 'label' },
  {
    n: 3,
    title: 'اذكر وظيفة واحدة / حدّد بدقّة موقع / ماذا ينتج عن',
    marks: 12,
    test: (it) => it.kind === 'recall' && it.ask !== 'reason' && it.ask !== 'explain',
  },
  { n: 4, title: 'أعطِ تفسيراً علمياً لكلٍّ ممّا يأتي', marks: 40, test: (it) => it.kind === 'recall' && (it.ask === 'reason' || it.ask === 'explain') },
  { n: 5, title: 'املأ المخطّط أو خارطة المفاهيم بالمصطلحات العلمية المناسبة', marks: 20, test: (it) => it.kind === 'map' },
  { n: 6, title: 'رتّب بدقّة', marks: 20, test: (it) => it.kind === 'order' },
  { n: 7, title: 'قارن بين كلٍّ ممّا يأتي', marks: 24, test: (it) => it.kind === 'compare' },
  { n: 8, title: 'تفكير ناقد وشمول', marks: 16, test: (it) => it.kind === 'case' || it.kind === 'exercise' },
]

export const ORDINAL = ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن']

/** رقم سؤال الفحص للبند (1–8) */
export const examQuestionOf = (it: Item): number => EXAM_QUESTIONS.find((q) => q.test(it))?.n ?? 8

/** بنود مقسومة على أسئلة الفحص بالترتيب (الأسئلة الفاضية ما بتطلع) */
export function groupByExam(items: Item[]): { q: ExamQuestion; items: Item[] }[] {
  return EXAM_QUESTIONS.map((q) => ({ q, items: items.filter((it) => examQuestionOf(it) === q.n) })).filter((g) => g.items.length)
}
