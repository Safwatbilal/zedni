import type { LessonContent, SciChapter } from '../../types'
import { RELIGION_PARTS } from './exam-parts'

// التربية الدينية الإسلامية – التاسع (طبعة 2026): 7 وحدات بدروسها. الصفحات من صفحات الدروس نفسها
// (فهرس الكتاب ص 4 – 5 متقدّم صفحة).
// بلا فصول: كل وحدة «فصل» واحد مفتاحه rel-n. الدرس جاهز لما يكون إله ملف بـ lessons.ts.

type U = { n: number; title: string; lessons: [string, number][]; end: number }

const BOOK: U[] = [
  {
    n: 1,
    title: 'القرآن الكريم (تلاوة)',
    lessons: [['نعمة القرآن الكريم', 7], ['البعث حقّ', 12], ['طريق الرشاد', 16], ['أدب المؤمن مع الله تعالى ورسوله ﷺ', 19], ['أخوّة الإيمان', 24], ['حقيقة الإيمان', 28]],
    end: 30,
  },
  {
    n: 2,
    title: 'القرآن الكريم (استحفاظ)',
    lessons: [['خيرة الخلق عباد الرحمن', 31], ['مكانة الشهداء عند الله تعالى', 36], ['فضل الاستقامة', 41], ['شكر النعمة', 46]],
    end: 49,
  },
  {
    n: 3,
    title: 'الحديث النبوي الشريف',
    lessons: [['تشريع حكيم', 51], ['منازل في الجنّة', 54], ['مسؤولية الإنسان', 57], ['صلة الرحم', 61], ['القوّة الحقيقية', 65], ['فضل عبادة الصيام', 69]],
    end: 72,
  },
  { n: 4, title: 'العقيدة الإسلامية', lessons: [['العقيدة الإسلامية', 74], ['الإسلام والإيمان والنفاق', 78], ['الإيمان بالقضاء والقدر', 83]], end: 86 },
  { n: 5, title: 'العبادات', lessons: [['الحجّ', 88], ['واجبات الحجّ', 93], ['العمرة', 97], ['فوائد الحجّ والعمرة', 100]], end: 102 },
  {
    n: 6,
    title: 'الأخلاق والتهذيب',
    lessons: [['الأسرة تحفظ الأفراد', 104], ['مكانة المرأة في الإسلام', 107], ['التواضع', 112], ['الإحسان', 115], ['قيمة الوقت', 119]],
    end: 122,
  },
  {
    n: 7,
    title: 'السيرة النبوية والأعلام',
    lessons: [['فتح مكّة (رمضان 8 هـ)', 124], ['غزوة حنين (8 هـ)', 128], ['السيّدة عائشة أمّ المؤمنين رضي الله عنها', 132], ['خالد بن الوليد رضي الله عنه', 136]],
    end: 140,
  },
]

/** وحدات الكتاب بأسمائها */
export const RELIGION_BOOK_UNITS = BOOK.map((u) => ({ n: u.n, title: u.title }))

/** كل وحدة «فصل» واحد بدروسها */
export const RELIGION_CHAPTERS: SciChapter[] = BOOK.map((u) => ({
  key: `rel-${u.n}`,
  unit: u.n,
  n: 1,
  title: u.title,
  pages: [u.lessons[0][1], u.end],
  lessons: u.lessons.map(([title, from], i) => ({
    id: `rel-${u.n}-${i + 1}`,
    title,
    pages: [from, (u.lessons[i + 1]?.[1] ?? u.end + 1) - 1] as [number, number],
  })),
}))

/**
 * The lesson as the app shows it: sections in the order of the exam paper, each titled from its paper part.
 * Used for the bundled TypeScript lessons (scripts) and for the lessons downloaded from the backend.
 */
export const toReligionLesson = (l: LessonContent): LessonContent => ({
  ...l,
  sections: [...l.sections]
    .filter((s) => s.items.length)
    .sort((a, b) => (a.q ?? 0) - (b.q ?? 0))
    .map((s) => {
      const p = RELIGION_PARTS.find((x) => x.n === s.q)
      return p ? { ...s, title: `${p.label}: ${p.title}`, hint: s.hint || `بالفحص ${p.marks} درجة` } : s
    }),
})
