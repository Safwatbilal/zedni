import { ARABIC_UNITS, arabicChapters, ENGLISH_UNITS, englishChapters, PHYSCHEM_UNITS, physchemChapters, RELIGION_UNITS, religionChapters, SCIENCE_UNITS, scienceChapters, SOCIAL_UNITS, socialChapters, subjectOfLesson, type Unit } from '@/module/home/data'
import { RELIGION_PARTS, RELIGION_SHUFFLE } from './content/religion/exam-parts'
import { PHYSCHEM_PARTS, PHYSCHEM_SHUFFLE } from './content/physchem/exam-parts'
import { SOCIAL_PARTS, SOCIAL_SHUFFLE } from './content/social/exam-parts'
import { ENGLISH_PARTS, ENGLISH_SHUFFLE } from './content/english/exam-parts'
import { ARABIC_PARTS, ARABIC_SHUFFLE } from './content/arabic/exam-parts'
import { EXAM_QUESTIONS, examQuestionOf } from './content/science/exam-questions'
import type { LessonSection, SciChapter } from './types'

// المواد اللي أقسام دروسها = أسئلة ورقة الفحص (العلوم والتربية الدينية والفيزياء والكيمياء والاجتماعيات والإنكليزي والعربي): نفس الصفحات
// (الوحدة، الفصل، التدريب بأسئلة الفحص، الدرس) بتشتغل لكل وحدة منها من هون.

export type PaperSubjectId = 'science' | 'religion' | 'physics-chem' | 'social' | 'english' | 'arabic'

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
  tk: 'sciExam' | 'relExam' | 'pcExam' | 'socExam' | 'enExam' | 'arExam'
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
  religion: {
    id: 'religion',
    units: RELIGION_UNITS,
    chapters: religionChapters,
    flat: true,
    questions: RELIGION_PARTS,
    sectionQuestion: (s) => s.q ?? 0,
    shuffle: RELIGION_SHUFFLE,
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
}

export const paperSubject = (id?: string): PaperSubject | undefined => (id && id in PAPER_SUBJECTS ? PAPER_SUBJECTS[id as PaperSubjectId] : undefined)

/** مادة الدرس إذا كانت من مواد ورقة الفحص */
export const paperOfLesson = (lessonId: string) => paperSubject(subjectOfLesson(lessonId))
