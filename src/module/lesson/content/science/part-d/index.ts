import type { LessonContent, SciChapter } from '../../../types'
import { bio_1_4_1 } from './bio-1-4-1'
import { bio_1_4_2 } from './bio-1-4-2'
import { bio_1_4_3 } from './bio-1-4-3'
import { bio_1_4_4 } from './bio-1-4-4'
import { bio_1_4_5 } from './bio-1-4-5'
import { bio_1_4_6 } from './bio-1-4-6'
import { bio_1_4_7 } from './bio-1-4-7'

// part-d: الوحدة الأولى، الفصل الرابع «أعضاء الحسّ (الحواسّ)» (ص 63 – 102).
// الفهرس بيقول العين 62 – 68، بس ص 62 تابعة للفصل التالت وص 63 مدخل الفصل، فالدرس الأول فعلياً 64 – 68.
export const chapters: SciChapter[] = [
  {
    key: 'bio-1-4',
    unit: 1,
    n: 4,
    title: 'أعضاء الحسّ (الحواسّ)',
    pages: [63, 102],
    lessons: [
      { id: 'bio-1-4-1', title: 'العين', pages: [64, 68] },
      { id: 'bio-1-4-2', title: 'آليّة الرؤية', pages: [69, 74] },
      { id: 'bio-1-4-3', title: 'عيوب الرؤية', pages: [75, 78] },
      { id: 'bio-1-4-4', title: 'الأذن', pages: [79, 85] },
      { id: 'bio-1-4-5', title: 'الأنف', pages: [86, 91] },
      { id: 'bio-1-4-6', title: 'اللسان', pages: [92, 96] },
      { id: 'bio-1-4-7', title: 'الجلد', pages: [97, 102] },
    ],
  },
]

export const lessons: LessonContent[] = [bio_1_4_1, bio_1_4_2, bio_1_4_3, bio_1_4_4, bio_1_4_5, bio_1_4_6, bio_1_4_7]
