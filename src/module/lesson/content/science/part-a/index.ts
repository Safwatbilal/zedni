import type { LessonContent, SciChapter } from '../../../types'
import { bio_1_1_1 } from './bio-1-1-1'
import { bio_1_1_2 } from './bio-1-1-2'
import { bio_1_1_3 } from './bio-1-1-3'
import { bio_1_1_4 } from './bio-1-1-4'

// part-a: الوحدة الأولى «الدعامة والتنسيق»، الفصل الأول «الجهاز الدعاميّ الحركيّ» (ص 5 – 26).
export const chapters: SciChapter[] = [
  {
    key: 'bio-1-1',
    unit: 1,
    n: 1,
    title: 'الجهاز الدعاميّ الحركيّ',
    pages: [5, 26],
    lessons: [
      { id: 'bio-1-1-1', title: 'الهيكل العظميّ لدى الإنسان', pages: [6, 12] },
      { id: 'bio-1-1-2', title: 'بنية العظم والمفاصل', pages: [13, 17] },
      { id: 'bio-1-1-3', title: 'نمو العظام', pages: [18, 21] },
      { id: 'bio-1-1-4', title: 'الجهاز العضليّ', pages: [22, 26] },
    ],
  },
]

export const lessons: LessonContent[] = [bio_1_1_1, bio_1_1_2, bio_1_1_3, bio_1_1_4]
