import type { iconName } from '@/assets/icons/iconRenderer/types'
import type { Grade } from '@/module/auth/types'
import { SCIENCE_CHAPTERS } from '@/module/lesson/content/science'
import { PHYSCHEM_BOOK_UNITS, PHYSCHEM_CHAPTERS } from '@/module/lesson/content/physchem'
import { SOCIAL_BOOK_UNITS, SOCIAL_CHAPTERS } from '@/module/lesson/content/social'
import { ENGLISH_BOOK_UNITS, ENGLISH_CHAPTERS } from '@/module/lesson/content/english'
import { ARABIC_BOOK_UNITS, ARABIC_CHAPTERS } from '@/module/lesson/content/arabic'
import { FRENCH_BOOK_UNITS, FRENCH_CHAPTERS } from '@/module/lesson/content/french'

// بيانات مؤقتة للواجهة بس، لحد ما يجهز الباك إند.
// وحدات الرياضيات بأسمائها من الكتاب (proposals/miras-math/units.json)، والمواد التانية لسا فاضية.

export type SubjectId =
  | 'math'
  | 'science'
  | 'physics-chem'
  | 'physics'
  | 'chemistry'
  | 'biology'
  | 'arabic'
  | 'english'
  | 'french'
  | 'social'
  | 'philosophy'
  | 'history'
  | 'geography'
  | 'religion'

export type Subject = { id: SubjectId; icon: iconName }

export const SUBJECTS_BY_GRADE: Record<Grade, Subject[]> = {
  ninth: [
    { id: 'math', icon: 'variable_outlined' },
    { id: 'science', icon: 'drip_outlined' },
    { id: 'physics-chem', icon: 'level_outlined' },
    { id: 'arabic', icon: 'book_outlined' },
    { id: 'english', icon: 'languages_outlined' },
    { id: 'french', icon: 'auto_translation_outlined' },
    { id: 'social', icon: 'globe_outlined' },
    { id: 'religion', icon: 'moon_outlined' },
  ],
  'bac-sci': [
    { id: 'math', icon: 'variable_outlined' },
    { id: 'physics', icon: 'level_outlined' },
    { id: 'chemistry', icon: 'drip_outlined' },
    { id: 'biology', icon: 'health_outlined' },
    { id: 'arabic', icon: 'book_outlined' },
    { id: 'english', icon: 'languages_outlined' },
    { id: 'french', icon: 'auto_translation_outlined' },
    { id: 'religion', icon: 'moon_outlined' },
  ],
  'bac-lit': [
    { id: 'arabic', icon: 'book_outlined' },
    { id: 'philosophy', icon: 'creativity_outlined' },
    { id: 'history', icon: 'hourglass_outlined' },
    { id: 'geography', icon: 'map_outlined' },
    { id: 'english', icon: 'languages_outlined' },
    { id: 'french', icon: 'auto_translation_outlined' },
    { id: 'religion', icon: 'moon_outlined' },
  ],
}

// ── الأسعار والاشتراك (مؤقت لحد ما ينحسم السعر ويجي الباك إند) ──
/** Approximate first exam paper, Damascus time. Only a fallback: the real date comes from the admin (exam-dates.ts). */
export const EXAM_DATE: Record<Grade, string> = {
  ninth: '2027-06-01T08:00:00+03:00',
  'bac-sci': '2027-06-01T08:00:00+03:00',
  'bac-lit': '2027-06-01T08:00:00+03:00',
}
/** آخر أيام قبل الفحص للنماذج الامتحانية، فالخطة بتخلّص الدروس قبلها */
export const REVIEW_DAYS = 14

/** سعر المادة الواحدة بالليرة السورية */
export const SUBJECT_PRICE = 25_000
/** المواد اللي محتواها جاهز (الباقي «قريباً») */
export const READY_SUBJECTS: Partial<Record<Grade, SubjectId[]>> = { ninth: ['math', 'science', 'religion', 'physics-chem', 'social', 'english', 'arabic', 'french'] }
/** أول درس بكل مادة مفتوح مجاناً قبل الاشتراك */
export const FREE_LESSON: Partial<Record<SubjectId, string>> = { math: 'alg-1-1', science: 'bio-1-1-1', religion: 'rel-1-1', 'physics-chem': 'phy-1-1', social: 'his-1-1', english: 'eng-1', arabic: 'ar-1-1', french: 'fr-1-1' }

/** مادة الدرس من رقمه: bio-… علوم، rel-… تربية دينية، phy-/chem-… فيزياء وكيمياء، his-/geog-… اجتماعيات، eng-… إنكليزي، ar-… عربي، fr-… فرنسي، والباقي (alg-/geo-) رياضيات */
export const subjectOfLesson = (id: string): SubjectId =>
  id.startsWith('bio-')
    ? 'science'
    : id.startsWith('rel-')
      ? 'religion'
      : id.startsWith('phy-') || id.startsWith('chem-')
        ? 'physics-chem'
        : id.startsWith('his-') || id.startsWith('geog-')
          ? 'social'
          : id.startsWith('eng-')
            ? 'english'
            : id.startsWith('ar-')
              ? 'arabic'
              : id.startsWith('fr-')
                ? 'french'
                : 'math'

/** `num`: the number shown on the card when it differs from `n` (a tab's units count from 1) */
export type Unit = { n: number; title: string; lessons: number; num?: number }

/** Subjects whose book has two parts: a tab per part on the subject page, each with its own units */
export type SubjectTab = { title: string; units: number[] }
export const SUBJECT_TABS: Partial<Record<SubjectId, SubjectTab[]>> = {
  social: [
    { title: 'التاريخ', units: [1, 2, 3, 4, 5] },
    { title: 'الجغرافيا', units: [6, 7, 8, 9, 10] },
  ],
  'physics-chem': [
    { title: 'الفيزياء', units: [1, 2, 3] },
    { title: 'الكيمياء', units: [4, 5, 6] },
  ],
}
export type BookId = 'algebra' | 'geometry'
export type Book = { id: BookId; title: string; units: Unit[] }

/** كتابا رياضيات التاسع، بنفس تقسيم الكتاب وأسمائه */
export const MATH_BOOKS: Book[] = [
  {
    id: 'algebra',
    title: 'الجبر',
    units: [
      { n: 1, title: 'الأعداد والكسور', lessons: 4 },
      { n: 2, title: 'قوى الأعداد العادية – الحساب بالرموز', lessons: 3 },
      { n: 3, title: 'معادلات ومتراجحات', lessons: 3 },
      { n: 4, title: 'جمل المعادلات', lessons: 3 },
      { n: 5, title: 'التابع', lessons: 2 },
      { n: 6, title: 'مبادئ الاحتمال والإحصاء', lessons: 4 },
    ],
  },
  {
    id: 'geometry',
    title: 'الهندسة',
    units: [
      { n: 1, title: 'النسب المثلثية لزاوية حادّة', lessons: 4 },
      { n: 2, title: 'مبرهنة النسب الثلاث', lessons: 3 },
      { n: 3, title: 'الزوايا والمضلّعات في الدائرة، المضلّعات المنتظمة', lessons: 3 },
      { n: 4, title: 'مجسّمات ومقاطع', lessons: 3 },
    ],
  },
]

/** درس بقائمة الوحدة. `id` بس للدروس اللي إلها تمارين جاهزة (module/lesson/content). */
export type LessonRef = { id?: string; title: string; pages: [number, number] }

/** دروس كل وحدة بأسمائها وصفحاتها من الكتاب. المفتاح: `${book}-${n}` */
export const UNIT_LESSONS: Record<string, { lessons: LessonRef[]; exercises: [number, number]; exercisesId?: string }> = {
  'algebra-1': {
    lessons: [
      { id: 'alg-1-1', title: 'طبيعة الأعداد', pages: [6, 8] },
      { id: 'alg-1-2', title: 'القواسم المشتركة لعددين صحيحين', pages: [8, 13] },
      { id: 'alg-1-3', title: 'كسور مختزلة', pages: [14, 16] },
      { id: 'alg-1-4', title: 'الجذر التربيعي لعدد موجب', pages: [16, 21] },
    ],
    exercises: [22, 26],
    exercisesId: 'alg-1-ex',
  },
  'algebra-2': {
    lessons: [
      { id: 'alg-2-1', title: 'قوة عدد عادي', pages: [29, 31] },
      { id: 'alg-2-2', title: 'النشر والتحليل', pages: [32, 33] },
      { id: 'alg-2-3', title: 'مطابقات شهيرة', pages: [34, 37] },
    ],
    exercises: [38, 41],
    exercisesId: 'alg-2-ex',
  },
  'algebra-3': {
    lessons: [
      { id: 'alg-3-1', title: 'معادلات الدرجة الأولى بمجهول واحد', pages: [44, 47] },
      { id: 'alg-3-2', title: 'معادلات - خاصة الجداء الصفري', pages: [48, 51] },
      { id: 'alg-3-3', title: 'متراجحات الدرجة الأولى بمجهول واحد', pages: [52, 56] },
    ],
    exercises: [57, 60],
    exercisesId: 'alg-3-ex',
  },
  'algebra-4': {
    lessons: [
      { id: 'alg-4-1', title: 'جملة معادلتين خطيتين بمجهولين', pages: [63, 67] },
      { id: 'alg-4-2', title: 'معادلة مستقيم', pages: [68, 69] },
      { id: 'alg-4-3', title: 'حل جملة معادلتين خطيتين بيانياً', pages: [70, 72] },
    ],
    exercises: [73, 76],
    exercisesId: 'alg-4-ex',
  },
  'algebra-5': {
    lessons: [
      { id: 'alg-5-1', title: 'مفهوم التابع', pages: [79, 81] },
      { id: 'alg-5-2', title: 'طرائق تعريف التابع', pages: [82, 87] },
    ],
    exercises: [88, 93],
    exercisesId: 'alg-5-ex',
  },
  'algebra-6': {
    lessons: [
      { id: 'alg-6-1', title: 'مفهوم الاحتمال', pages: [96, 102] },
      { id: 'alg-6-2', title: 'أحداث متنافية، أحداث متعاكسة', pages: [103, 104] },
      { id: 'alg-6-3', title: 'تجارب عشوائية مركبة', pages: [105, 107] },
      { id: 'alg-6-4', title: 'الربيعات', pages: [108, 110] },
    ],
    exercises: [111, 116],
    exercisesId: 'alg-6-ex',
  },
  'geometry-1': {
    lessons: [
      { id: 'geo-1-1', title: 'بعض خواص التناسب', pages: [4, 6] },
      { id: 'geo-1-2', title: 'النسب المثلثية لزاوية حادّة', pages: [7, 10] },
      { id: 'geo-1-3', title: 'علاقتان مهمتان بين النسب المثلثية', pages: [11, 12] },
      { id: 'geo-1-4', title: 'نسب زوايا شهيرة', pages: [13, 15] },
    ],
    exercises: [16, 19],
    exercisesId: 'geo-1-ex',
  },
  'geometry-2': {
    lessons: [
      { id: 'geo-2-1', title: 'مبرهنة النسب الثلاث', pages: [22, 24] },
      { id: 'geo-2-2', title: 'عكس مبرهنة النسب الثلاث', pages: [25, 28] },
      { id: 'geo-2-3', title: 'التشابه', pages: [29, 33] },
    ],
    exercises: [33, 38],
    exercisesId: 'geo-2-ex',
  },
  'geometry-3': {
    lessons: [
      { id: 'geo-3-1', title: 'زوايا محيطية وزوايا مركزية', pages: [40, 46] },
      { id: 'geo-3-2', title: 'الرباعي الدائري', pages: [47, 50] },
      { id: 'geo-3-3', title: 'المضلّعات المنتظمة', pages: [51, 53] },
    ],
    exercises: [54, 59],
    exercisesId: 'geo-3-ex',
  },
  'geometry-4': {
    lessons: [
      { id: 'geo-4-1', title: 'تذكرة بالمجسّمات', pages: [62, 65] },
      { id: 'geo-4-2', title: 'الكرة', pages: [66, 69] },
      { id: 'geo-4-3', title: 'مقاطع مجسّمات', pages: [70, 77] },
    ],
    exercises: [78, 84],
    exercisesId: 'geo-4-ex',
  },
}

/** وحدات كتاب العلوم (علم الأحياء) للتاسع؛ فصول كل وحدة من SCIENCE_CHAPTERS حسب `unit` */
export const SCIENCE_UNITS: Unit[] = [
  { n: 1, title: 'الدعامة والتنسيق' },
  { n: 2, title: 'وظائف التغذية' },
  { n: 3, title: 'علم الوراثة والتكاثر' },
  { n: 4, title: 'النبات والبيئة' },
].map((u) => ({ ...u, lessons: SCIENCE_CHAPTERS.filter((c) => c.unit === u.n && !isEvalChapter(c.key)).reduce((s, c) => s + c.lessons.length, 0) }))

/** فصل «تقويم الوحدة» (مفتاحه متل 'bio-1-eval') */
export function isEvalChapter(key: string) {
  return key.endsWith('-eval')
}

/** فصول وحدة علوم بالترتيب، والتقويم بالآخر */
export const scienceChapters = (unit: number) =>
  SCIENCE_CHAPTERS.filter((c) => c.unit === unit).sort((a, b) => Number(isEvalChapter(a.key)) - Number(isEvalChapter(b.key)) || a.n - b.n)

// التربية الدينية: وحداتها ودروسها من الباك اند (content/structure.ts عبر paper-subjects.ts)، مو من هون.

/** وحدات كتاب الفيزياء والكيمياء للتاسع (بلا فصول: دروس الوحدة مباشرة، وأسئلة الوحدة بآخرها) */
export const PHYSCHEM_UNITS: Unit[] = PHYSCHEM_BOOK_UNITS.map((u) => ({ ...u, lessons: PHYSCHEM_CHAPTERS.find((c) => c.unit === u.n)?.lessons.filter((l) => !l.id.endsWith('-eval')).length ?? 0 }))

/** «فصل» وحدة الفيزياء والكيمياء (واحد بكل وحدة) */
export const physchemChapters = (unit: number) => PHYSCHEM_CHAPTERS.filter((c) => c.unit === unit)

/** وحدات الاجتماعيات للتاسع: 1 – 5 تاريخ و 6 – 10 جغرافيا (بلا فصول: دروس الوحدة مباشرة) */
export const SOCIAL_UNITS: Unit[] = SOCIAL_BOOK_UNITS.map((u) => ({ ...u, lessons: SOCIAL_CHAPTERS.find((c) => c.unit === u.n)?.lessons.length ?? 0 }))

/** «فصل» وحدة الاجتماعيات (واحد بكل وحدة) */
export const socialChapters = (unit: number) => SOCIAL_CHAPTERS.filter((c) => c.unit === unit)

/** وحدات الإنكليزي للتاسع: الوحدة = Module من الكتاب (بلا فصول: دروسها Units الكتاب مباشرة) */
export const ENGLISH_UNITS: Unit[] = ENGLISH_BOOK_UNITS.map((u) => ({ ...u, lessons: ENGLISH_CHAPTERS.find((c) => c.unit === u.n)?.lessons.length ?? 0 }))

/** «فصل» وحدة الإنكليزي (واحد بكل Module) */
export const englishChapters = (unit: number) => ENGLISH_CHAPTERS.filter((c) => c.unit === unit)

/** وحدات العربي للتاسع (بلا فصول: دروس الوحدة مباشرة) */
export const ARABIC_UNITS: Unit[] = ARABIC_BOOK_UNITS.map((u) => ({ ...u, lessons: ARABIC_CHAPTERS.find((c) => c.unit === u.n)?.lessons.length ?? 0 }))

/** «فصل» وحدة العربي (واحد بكل وحدة) */
export const arabicChapters = (unit: number) => ARABIC_CHAPTERS.filter((c) => c.unit === unit)

/** وحدات الفرنسي (Unités)، وكل وحدة درسين */
export const FRENCH_UNITS: Unit[] = FRENCH_BOOK_UNITS.map((u) => ({ ...u, lessons: FRENCH_CHAPTERS.find((c) => c.unit === u.n)?.lessons.length ?? 0 }))

/** فصل الوحدة (الوحدة كلها «فصل» واحد) */
export const frenchChapters = (unit: number) => FRENCH_CHAPTERS.filter((c) => c.unit === unit)
