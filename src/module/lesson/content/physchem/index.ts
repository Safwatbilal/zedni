import type { Item, LessonContent, SciChapter } from '../../types'
import { PHYSCHEM_PARTS } from './exam-parts'
import { PHYSCHEM_LESSON_LIST } from './lessons'

// الفيزياء والكيمياء – التاسع (طبعة 2026): كتاب واحد، 6 وحدات (1 – 3 فيزياء، 4 – 6 كيمياء).
// صفحات الـ PDF = صفحات الكتاب. بلا فصول: كل وحدة «فصل» واحد مفتاحه pc-n، وبآخرها «أسئلة الوحدة».
// الدرس جاهز لما يكون إله ملف بـ lessons.ts. المرجع: research/physics-grade9/notes/

type U = { n: number; title: string; lessons: [string, string, number, number][] }

const BOOK: U[] = [
  {
    n: 1,
    title: 'الكهرباء والمغناطيسيّة',
    lessons: [
      ['phy-1-1', 'الحقل المغناطيسيّ المتولّد عن التيّارات الكهربائيّة', 3, 12],
      ['phy-1-2', 'تأثير الحقل المغناطيسيّ في التيّار الكهربائيّ', 13, 18],
      ['phy-1-3', 'التحريض الكهرطيسيّ', 19, 24],
      ['phy-1-eval', 'أسئلة وحدة الكهرباء والمغناطيسيّة', 25, 28],
    ],
  },
  {
    n: 2,
    title: 'الميكانيك والطاقة',
    lessons: [
      ['phy-2-1', 'عزم القوّة', 29, 36],
      ['phy-2-2', 'عزم المزدوجة', 37, 44],
      ['phy-2-3', 'توازن جسم صلب', 45, 54],
      ['phy-2-4', 'الطاقة وتحوّلاتها', 55, 73],
      ['phy-2-eval', 'أسئلة وحدة الميكانيك والطاقة', 74, 78],
    ],
  },
  {
    n: 3,
    title: 'الأمواج والاهتزازات',
    lessons: [
      ['phy-3-1', 'الحركة الاهتزازيّة', 79, 82],
      ['phy-3-2', 'الأمواج وخصائصها', 83, 93],
      ['phy-3-eval', 'أسئلة وحدة الأمواج والاهتزازات', 94, 94],
    ],
  },
  {
    n: 4,
    title: 'الكيمياء اللاعضويّة',
    lessons: [
      ['chem-4-1', 'المحاليل المائيّة', 95, 102],
      ['chem-4-2', 'المحاليل الحمضيّة', 103, 110],
      ['chem-4-3', 'المحاليل الأساسيّة', 111, 118],
      ['chem-4-4', 'أنواع التفاعلات الكيميائيّة', 119, 132],
      ['chem-4-5', 'الأملاح', 133, 143],
      ['chem-4-eval', 'أسئلة وحدة الكيمياء اللاعضويّة', 144, 146],
    ],
  },
  {
    n: 5,
    title: 'الكيمياء العضويّة',
    lessons: [
      ['chem-5-1', 'مدخل إلى الكيمياء العضويّة', 147, 155],
      ['chem-5-2', 'المركّبات الهدروكربونيّة المشبعة (الألكانات)', 156, 161],
      ['chem-5-3', 'المركّبات الهدروكربونيّة غير المشبعة', 162, 168],
      ['chem-5-eval', 'أسئلة وحدة الكيمياء العضويّة', 169, 172],
    ],
  },
  { n: 6, title: 'الكيمياء النوويّة', lessons: [['chem-6-1', 'النشاط الإشعاعيّ', 173, 180]] },
]

/** وحدات الكتاب بأسمائها */
export const PHYSCHEM_BOOK_UNITS = BOOK.map((u) => ({ n: u.n, title: u.title }))

/** كل وحدة «فصل» واحد بدروسها */
export const PHYSCHEM_CHAPTERS: SciChapter[] = BOOK.map((u) => ({
  key: `pc-${u.n}`,
  unit: u.n,
  n: 1,
  title: u.title,
  pages: [u.lessons[0][2], u.lessons[u.lessons.length - 1][3]],
  lessons: u.lessons.map(([id, title, from, to]) => ({ id, title, pages: [from, to] as [number, number] })),
}))

/** مفتاح البند للتكرار: نفس النوع والنص والخيارات والصورة/المحاكاة */
const itemKey = (it: Item) =>
  'q' in it && typeof it.q === 'string' ? `${it.kind}|${it.q.trim()}|${JSON.stringify(it.reaction ?? it.image ?? '')}|${'options' in it ? it.options.join('|') : ''}` : ''

/** البند المكرّر حرفياً بدرس لاحق (أسئلة الوحدة بتعيد أسئلة الدروس أحياناً) بيضل بأول درس بس */
const seen = new Set<string>()
const dedupe = (items: Item[]) =>
  items.filter((it) => {
    const k = itemKey(it)
    if (!k) return true
    if (seen.has(k)) return false
    seen.add(k)
    return true
  })

/** أقسام الدرس بترتيب أجزاء الورقة، وكل قسم عنوانه جزء الورقة */
export const PHYSCHEM_LESSONS: LessonContent[] = PHYSCHEM_LESSON_LIST.map((l) => ({
  ...l,
  sections: [...l.sections]
    .map((s) => ({ ...s, items: dedupe(s.items) }))
    .filter((s) => s.items.length)
    .sort((a, b) => (a.q ?? 0) - (b.q ?? 0))
    .map((s) => {
      const p = PHYSCHEM_PARTS.find((x) => x.n === s.q)
      return p ? { ...s, title: `${p.label}: ${p.title}` } : s
    }),
}))
