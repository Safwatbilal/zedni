import type { Item, LessonContent, LessonSection } from '../types'

// ورقة امتحان الرياضيات (النموذج الاسترشادي 2026، 600 درجة) بأقسامها وترتيبها:
//   أولاً — السؤال الأول: اختر (70)   أولاً — السؤال الثاني: أكمل (30)
//   ثانياً — التمرينات (300)          ثالثاً — المسائل (200)
// أقسام كل درس رياضيات = هالأقسام (اللي إلها بنود بالدرس)، وبنود الدرس بتتوزّع عليها بترتيب الكتاب.
// صح/غلط بيروح عـ «اختر» (أقرب شكل بالورقة)، والرسم (معلم، مستقيم أعداد، شجرة، اكبس عالشكل) عـ «التمرينات».

export type MathQuestion = {
  n: number
  /** راس القسم متل الورقة: «أولاً — السؤال الأول» */
  label: string
  /** اسم قصير للشارات: اختر، أكمل… */
  short: string
  /** تعليمته متل الورقة */
  title: string
  /** درجته بالامتحان */
  marks: number
}

export const MATH_QUESTIONS: MathQuestion[] = [
  { n: 1, label: 'أولاً — السؤال الأول', short: 'اختر', title: 'اختر الإجابة الصحيحة', marks: 70 },
  { n: 2, label: 'أولاً — السؤال الثاني', short: 'أكمل', title: 'أكمل الفراغات بما يناسبها', marks: 30 },
  { n: 3, label: 'ثانياً — التمرينات', short: 'التمرينات', title: 'حلّ التمارين الآتية', marks: 300 },
  { n: 4, label: 'ثالثاً — المسائل', short: 'المسائل', title: 'حلّ المسائل الآتية', marks: 200 },
]

/** مسألة (مو تمرين): من مسائل الدورات، أو من «لإحراز تقدّم»/«مسائل» الكتاب، أو تمرين طويل بأربع طلبات وأكتر */
function isProblem(it: Item, section: string): boolean {
  if (it.kind !== 'exercise') return false
  if (/مسأل/.test(it.exam?.q ?? '')) return true
  if (/لإحراز تقدّم/.test(section)) return true
  const marks = it.parts.reduce((n, p) => n + p.steps.reduce((m, s) => m + s.mark, 0), 0)
  return it.parts.length >= 4 || (it.parts.length >= 3 && marks >= 50)
}

/** رقم قسم الورقة للبند (section = عنوان قسم الكتاب يلي جاي منه) */
export function mathQuestionOf(it: Item, section: string): number {
  switch (it.kind) {
    case 'mcq':
    case 'tf':
      return 1
    case 'complete':
      return 2
    default:
      return isProblem(it, section) ? 4 : 3
  }
}

/** الدرس بأقسام الورقة بدل أقسام الكتاب؛ q = رقم القسم (1–4) */
export function toExamForm(l: LessonContent): LessonContent {
  const all = l.sections.flatMap((s) => s.items.map((it) => ({ it, n: mathQuestionOf(it, s.title) })))
  return {
    ...l,
    sections: MATH_QUESTIONS.map((q) => ({ q, items: all.filter((x) => x.n === q.n).map((x) => x.it) }))
      .filter((g) => g.items.length)
      .map(
        ({ q, items }): LessonSection => ({
          title: `${q.label}: ${q.title}`,
          page: l.pages,
          hint: `بالامتحان ${q.marks} درجة`,
          items,
          q: q.n,
        }),
      ),
  }
}

/** شاشة الشرح قبل قسم رياضيات (النصوص من ar.json: mathExam.intro) */
export const mathIntro = (q: MathQuestion, t: (k: string) => string) => ({
  label: q.label,
  title: q.title,
  exam: t(`mathExam.intro.exam${q.n}`),
  how: t(`mathExam.intro.how${q.n}`),
})

/** كل قسم بالورقة: كم سؤال، كم بيختار منهن، ودرجة السؤال */
export const PAPER_SHAPE: Record<number, { count: number; choose: number; marks: number }> = {
  1: { count: 9, choose: 7, marks: 10 },
  2: { count: 4, choose: 3, marks: 10 },
  3: { count: 5, choose: 4, marks: 75 },
  4: { count: 3, choose: 2, marks: 100 },
}

/** شكل النموذج الامتحاني لقسم من `available` سؤال: لو الأسئلة أقل من الورقة بنصغّر، والوقت 12 ثانية للدرجة (120 د لـ 600) */
export function partShape(n: number, available: number) {
  const s = PAPER_SHAPE[n]
  const count = Math.min(s.count, available)
  const choose = count > s.choose ? s.choose : count
  return { count, choose, marks: s.marks, minutes: Math.max(1, Math.ceil((choose * s.marks * 12) / 60)) }
}
