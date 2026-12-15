import type { Item, LessonContent, SciChapter } from '../../types'
import { ENGLISH_PARTS } from './exam-parts'
import { ENGLISH_LESSON_LIST } from './lessons'

// اللغة الإنكليزية – التاسع (Emar، طبعة 2026): كتاب الطالب (Textbook) + كتاب الأنشطة (Workbook).
// بالتطبيق: الوحدة = Module (6)، والدرس = Unit من الكتاب (12) + مراجعتا Review / Progress Test.
// معرّفات الدروس: eng-N (Unit N) و eng-pt1 / eng-pt2. الصفحات = صفحات كتاب الطالب.
// الدرس جاهز لما يكون إله ملف بـ lessons.ts. المرجع: research/english-grade9/notes/

type U = { n: number; title: string; lessons: [string, string, number, number][] }

const BOOK: U[] = [
  { n: 1, title: 'Module 1: Make a Difference', lessons: [['eng-1', 'Work Together to Make it Better', 4, 8], ['eng-2', 'Creativity & Initiatives', 9, 14]] },
  { n: 2, title: 'Module 2: The Future World', lessons: [['eng-3', 'A More Comfortable Life', 16, 20], ['eng-4', 'Transport and Tourism', 21, 26]] },
  {
    n: 3,
    title: 'Module 3: Decision Making',
    lessons: [['eng-5', 'Make Up Your Mind', 28, 31], ['eng-6', 'Exciting Challenge', 32, 37], ['eng-pt1', 'Review 1 & Progress Test 1', 38, 40]],
  },
  { n: 4, title: 'Module 4: On The Edge', lessons: [['eng-7', 'Critical Moments', 42, 46], ['eng-8', 'At Risk', 47, 54]] },
  { n: 5, title: 'Module 5: Values & Time', lessons: [['eng-9', 'Stay Positive', 56, 59], ['eng-10', 'Time Waits for No One', 60, 65]] },
  {
    n: 6,
    title: 'Module 6: Keep in Touch',
    lessons: [['eng-11', 'Ready to Contact?', 67, 71], ['eng-12', 'Silent, yet Talking!', 72, 78], ['eng-pt2', 'Review 2 & Progress Test 2', 79, 80]],
  },
]

/** وحدات الكتاب (Modules) بأسمائها */
export const ENGLISH_BOOK_UNITS = BOOK.map((u) => ({ n: u.n, title: u.title }))

/** كل Module «فصل» واحد بدروسه */
export const ENGLISH_CHAPTERS: SciChapter[] = BOOK.map((u) => ({
  key: `eng-${u.n}`,
  unit: u.n,
  n: 1,
  title: u.title,
  pages: [u.lessons[0][2], u.lessons[u.lessons.length - 1][3]],
  lessons: u.lessons.map(([id, title, from, to]) => ({ id, title, pages: [from, to] as [number, number] })),
}))

/** معنى الجملة بالعربي بيطلع بالشرح بعد الجواب: سطر جديد بآخر «السبب» */
const withMeaning = (why: string | undefined, tr: string | undefined) => (tr ? `${why ?? ''}\nالمعنى: ${tr}` : why)

/** ترجمة البنود (غير نص التمرين) بتنضاف لشرحها */
const translate = (it: Item): Item =>
  it.kind === 'exercise'
    ? { ...it, parts: it.parts.map((p) => ({ ...p, steps: p.steps.map((s) => ({ ...s, why: withMeaning(s.why, s.tr) })) })) }
    : { ...it, why: withMeaning(it.why, it.tr) }

/** أقسام الدرس بترتيب أجزاء الورقة (A – F)، وكل قسم عنوانه جزء الورقة */
export const ENGLISH_LESSONS: LessonContent[] = ENGLISH_LESSON_LIST.map((l) => ({
  ...l,
  sections: [...l.sections]
    .filter((s) => s.items.length)
    .map((s) => ({ ...s, items: s.items.map(translate) }))
    .sort((a, b) => (a.q ?? 0) - (b.q ?? 0))
    .map((s) => {
      const p = ENGLISH_PARTS.find((x) => x.n === s.q)
      return p ? { ...s, title: `${p.label}. ${p.title}`, hint: s.hint || `بالفحص ${p.marks} درجة` } : s
    }),
}))
