import type { Item, LessonContent, SciChapter } from '../../types'
import { FRENCH_PARTS } from './exam-parts'
import { FRENCH_LESSON_LIST } from './lessons'

// اللغة الفرنسية – التاسع (طبعة 2027): الكتاب (Livre) + كتاب الأنشطة (Je m'entraîne).
// بالتطبيق: الوحدة = Unité من الكتاب (6)، وكل وحدة درسين:
//   fr-U-1 الفهم (السماعي والقرائي والمفردات): أجزاء الورقة I-A/B/C
//   fr-U-2 القواعد (Mes outils) والتعبير الكتابي: أجزاء الورقة II و III
// الدرس جاهز لما يكون إله ملف بـ lessons.ts. الصفحات = صفحات الكتاب. المرجع: research/french-grade9/notes/

type U = { n: number; title: string; from: number; to: number; split: number }

// split = أول صفحة «Mes outils» بالوحدة (من هون بيبلش الدرس التاني)
const BOOK: U[] = [
  { n: 1, title: 'Mon entourage', from: 5, to: 18, split: 12 },
  { n: 2, title: 'Je suis solidaire', from: 19, to: 32, split: 26 },
  { n: 3, title: 'La culture', from: 33, to: 46, split: 40 },
  { n: 4, title: '.com', from: 47, to: 60, split: 54 },
  { n: 5, title: 'Je me sens bien', from: 61, to: 74, split: 68 },
  { n: 6, title: 'J’ai besoin de toi !', from: 75, to: 88, split: 82 },
]

/** وحدات الكتاب بأسمائها */
export const FRENCH_BOOK_UNITS = BOOK.map((u) => ({ n: u.n, title: `Unité ${u.n} : ${u.title}` }))

/** كل وحدة «فصل» واحد بدرسيها */
export const FRENCH_CHAPTERS: SciChapter[] = BOOK.map((u) => ({
  key: `fr-${u.n}`,
  unit: u.n,
  n: 1,
  title: `Unité ${u.n} : ${u.title}`,
  pages: [u.from, u.to],
  lessons: [
    { id: `fr-${u.n}-1`, title: 'Compréhension et vocabulaire', pages: [u.from, u.split - 1] as [number, number] },
    { id: `fr-${u.n}-2`, title: 'Mes outils et expression écrite', pages: [u.split, u.to] as [number, number] },
  ],
}))

/** معنى الجملة بالعربي بيطلع بالشرح بعد الجواب: سطر جديد بآخر «السبب» */
const withMeaning = (why: string | undefined, tr: string | undefined) => (tr ? `${why ?? ''}\nالمعنى: ${tr}` : why)

/** ترجمة البنود (غير نص التمرين) بتنضاف لشرحها */
const translate = (it: Item): Item =>
  it.kind === 'exercise'
    ? { ...it, parts: it.parts.map((p) => ({ ...p, steps: p.steps.map((s) => ({ ...s, why: withMeaning(s.why, s.tr) })) })) }
    : { ...it, why: withMeaning(it.why, it.tr) }

/** أقسام الدرس بترتيب أجزاء الورقة، وكل قسم عنوانه جزء الورقة */
export const FRENCH_LESSONS: LessonContent[] = FRENCH_LESSON_LIST.map((l) => {
  const ch = FRENCH_CHAPTERS.flatMap((c) => c.lessons).find((x) => x.id === l.id)
  return {
    ...l,
    // عنوان الدرس من الملف إذا في (متل أسماء القواعد)، وإلا من الخريطة فوق
    title: l.title || ch?.title || l.id,
    sections: [...l.sections]
      .filter((s) => s.items.length)
      .map((s) => ({ ...s, items: s.items.map(translate) }))
      .sort((a, b) => (a.q ?? 0) - (b.q ?? 0))
      .map((s) => {
        const p = FRENCH_PARTS.find((x) => x.n === s.q)
        return p ? { ...s, title: `${p.label}. ${p.title}`, hint: s.hint || `بالفحص ${p.marks} درجة` } : s
      }),
  }
})
