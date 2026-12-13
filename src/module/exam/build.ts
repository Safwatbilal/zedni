import { LESSONS } from '@/module/lesson/content'
import type { Item } from '@/module/lesson/types'
import type { Paper, PaperQ } from './paper'
import { PAPERS } from './papers'

// نموذج امتحاني بقالب ورقة 2026 الرسمية: ساعتان والدرجة 600، ومع اختيار متل الورقة.
//   اختر 7 من 9 (70) · أكمل 3 من 4 (30) · تمارين 4 من 5 (300) · مسائل 2 من 3 (200)
// البنود القصيرة من دروس الكتاب، والتمارين والمسائل أسئلة حقيقية من الدورات الكاملة.

export const EXAM_MINUTES = 120
export const EXAM_TOTAL = 600

export const ORDINALS = ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع']
const ORDINALS_F = ['الأولى', 'الثانية', 'الثالثة']

const shuffle = <T,>(a: T[]) => {
  const b = [...a]
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[b[i], b[j]] = [b[j], b[i]]
  }
  return b
}

/** بنود قصيرة من الدروس (اختر / أكمل)، كل بند سؤال بعشر درجات */
function short(kind: Item['kind'], n: number, lessonIds: string[]): PaperQ[] {
  const pool = lessonIds.flatMap((id) => LESSONS[id].sections.flatMap((s) => s.items.filter((it) => it.kind === kind).map((item) => ({ id, item }))))
  return shuffle(pool)
    .slice(0, n)
    .map((p, i) => ({ title: `السؤال ${i + 1}`, marks: 10, lessons: [p.id], items: [p.item] }))
}

/** أسئلة طويلة من الدورات: التمارين (60–75) أو المسائل (100)، كل واحد من دورة */
function fromPapers(kind: 'exercise' | 'problem', n: number): PaperQ[] {
  const pool = PAPERS.filter((p) => p.id !== 'model-2026').flatMap((p) =>
    p.parts.flatMap((part) =>
      part.questions
        .filter((q) => (kind === 'problem' ? q.marks === 100 : q.marks >= 60 && q.marks <= 75))
        .map((q) => ({ q, from: p.label })),
    ),
  )
  const seen = new Set<string>()
  const picked: { q: PaperQ; from: string }[] = []
  for (const c of shuffle(pool)) {
    if (seen.has(c.from)) continue
    seen.add(c.from)
    picked.push(c)
    if (picked.length === n) break
  }
  const ord = kind === 'problem' ? ORDINALS_F : ORDINALS
  return picked.map(({ q, from }, i) => ({
    ...q,
    title: `${kind === 'problem' ? 'المسألة' : 'التمرين'} ${ord[i]}`,
    from,
    marks: kind === 'problem' ? 100 : 75,
  }))
}

/** ورقة عشوائية بقالب 2026 */
export function randomPaper(lessonIds: string[]): Paper {
  return {
    id: 'random',
    year: 2026,
    label: 'نموذج امتحاني',
    minutes: EXAM_MINUTES,
    total: EXAM_TOTAL,
    parts: [
      { title: 'أولاً — السؤال الأول: اختر الإجابة الصحيحة لسبعةٍ فقط من الأسئلة الآتية', choose: 7, questions: short('mcq', 9, lessonIds) },
      { title: 'أولاً — السؤال الثاني: أكمل الفراغات في ثلاثةٍ فقط مما يأتي', choose: 3, questions: short('complete', 4, lessonIds) },
      { title: 'ثانياً — حلّ أربعةً فقط من التمارين الخمسة الآتية (75 درجة لكل تمرين)', choose: 4, questions: fromPapers('exercise', 5) },
      { title: 'ثالثاً — حلّ مسألتين فقط من المسائل الثلاث الآتية (100 درجة لكل مسألة)', choose: 2, questions: fromPapers('problem', 3) },
    ],
  }
}
