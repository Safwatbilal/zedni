import { ARABIC_UNITS, arabicChapters, ENGLISH_UNITS, FRENCH_UNITS, frenchChapters, englishChapters, PHYSCHEM_UNITS, physchemChapters, SCIENCE_UNITS, scienceChapters, SOCIAL_UNITS, socialChapters, subjectOfLesson, type Unit } from '@/module/home/data'
import { structureOf } from '@/module/content/structure'
import { PHYSCHEM_PARTS, PHYSCHEM_SHUFFLE } from './content/physchem/exam-parts'
import { SOCIAL_PARTS, SOCIAL_SHUFFLE } from './content/social/exam-parts'
import { ENGLISH_PARTS, ENGLISH_SHUFFLE } from './content/english/exam-parts'
import { ARABIC_PARTS, ARABIC_SHUFFLE } from './content/arabic/exam-parts'
import { FRENCH_PARTS, FRENCH_SHUFFLE } from './content/french/exam-parts'
import { EXAM_QUESTIONS, examQuestionOf } from './content/science/exam-questions'
import type { LessonSection, SciChapter } from './types'

// المواد اللي أقسام دروسها = أسئلة ورقة الفحص (العلوم والتربية الدينية والفيزياء والكيمياء والاجتماعيات والإنكليزي والعربي والفرنسي): نفس الصفحات
// (الوحدة، الفصل، التدريب بأسئلة الفحص، الدرس) بتشتغل لكل وحدة منها من هون.

export type PaperSubjectId = 'science' | 'religion' | 'physics-chem' | 'social' | 'english' | 'arabic' | 'french'

/** سؤال (أو جزء سؤال) من ورقة الفحص كبطاقة */
export type PaperQuestion = {
  n: number
  title: string
  marks: number
  /** الرقم الكبير بالبطاقة: رقم السؤال بالورقة (افتراضي n) */
  qn?: number
  /** راس البطاقة بدل «السؤال n» */
  label?: string
}

export type PaperSubject = {
  id: PaperSubjectId
  units: Unit[]
  /** فصول الوحدة بالترتيب (التقويم بالآخر) */
  chapters: (unit: number) => SciChapter[]
  /** الوحدة دروس مباشرة بلا فصول (صفحة الوحدة بتعرض الدروس) */
  flat?: boolean
  questions: PaperQuestion[]
  /** رقم سؤال الفحص لقسم درس */
  sectionQuestion: (s: Pick<LessonSection, 'items' | 'q'>) => number
  /** الأسئلة اللي بتنخلط مع كل زيارة (ترتيب البنود وخيارات «اختر») */
  shuffle: number[]
  /** مفتاح الترجمة لنصوص التدريب الخاصة بالمادة */
  tk: 'sciExam' | 'relExam' | 'pcExam' | 'socExam' | 'enExam' | 'arExam' | 'frExam'
}

export const PAPER_SUBJECTS: Record<PaperSubjectId, PaperSubject> = {
  science: {
    id: 'science',
    units: SCIENCE_UNITS,
    chapters: scienceChapters,
    questions: EXAM_QUESTIONS,
    // أقسام درس العلوم مبنية سؤال سؤال، فأول بند بيكفي
    sectionQuestion: (s) => (s.items.length ? examQuestionOf(s.items[0]) : 0),
    shuffle: [1],
    tk: 'sciExam',
  },
  // Religion comes from the backend: units, lessons, exam parts and shuffle are read from its copy each time
  // (content/structure.ts), empty until the subject is loaded.
  religion: {
    id: 'religion',
    get units() {
      return structureOf('religion').units
    },
    chapters: (unit) => structureOf('religion').chapters.filter((c) => c.unit === unit),
    flat: true,
    get questions() {
      return structureOf('religion').parts
    },
    sectionQuestion: (s) => s.q ?? 0,
    get shuffle() {
      return structureOf('religion').shuffle
    },
    tk: 'relExam',
  },
  'physics-chem': {
    id: 'physics-chem',
    units: PHYSCHEM_UNITS,
    chapters: physchemChapters,
    flat: true,
    questions: PHYSCHEM_PARTS,
    sectionQuestion: (s) => s.q ?? 0,
    shuffle: PHYSCHEM_SHUFFLE,
    tk: 'pcExam',
  },
  social: {
    id: 'social',
    units: SOCIAL_UNITS,
    chapters: socialChapters,
    flat: true,
    questions: SOCIAL_PARTS,
    sectionQuestion: (s) => s.q ?? 0,
    shuffle: SOCIAL_SHUFFLE,
    tk: 'socExam',
  },
  english: {
    id: 'english',
    units: ENGLISH_UNITS,
    chapters: englishChapters,
    flat: true,
    questions: ENGLISH_PARTS,
    sectionQuestion: (s) => s.q ?? 0,
    shuffle: ENGLISH_SHUFFLE,
    tk: 'enExam',
  },
  arabic: {
    id: 'arabic',
    units: ARABIC_UNITS,
    chapters: arabicChapters,
    flat: true,
    questions: ARABIC_PARTS,
    sectionQuestion: (s) => s.q ?? 0,
    shuffle: ARABIC_SHUFFLE,
    tk: 'arExam',
  },
  french: {
    id: 'french',
    units: FRENCH_UNITS,
    chapters: frenchChapters,
    flat: true,
    questions: FRENCH_PARTS,
    sectionQuestion: (s) => s.q ?? 0,
    shuffle: FRENCH_SHUFFLE,
    tk: 'frExam',
  },
}

export const paperSubject = (id?: string): PaperSubject | undefined => (id && id in PAPER_SUBJECTS ? PAPER_SUBJECTS[id as PaperSubjectId] : undefined)

/** مادة الدرس إذا كانت من مواد ورقة الفحص */
export const paperOfLesson = (lessonId: string) => paperSubject(subjectOfLesson(lessonId))
