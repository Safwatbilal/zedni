import type { LessonContent, SciChapter } from '../../../types'
import { bio_2_1_1 } from './bio-2-1-1'
import { bio_2_1_2 } from './bio-2-1-2'
import { bio_2_2_1 } from './bio-2-2-1'
import { bio_2_2_2 } from './bio-2-2-2'
import { bio_2_2_3 } from './bio-2-2-3'
import { bio_2_2_4 } from './bio-2-2-4'
import { bio_2_2_5 } from './bio-2-2-5'

// part-e: الوحدة الثانية (وظائف التغذية، غلاف الوحدة ص 112) — الهضم (ص 113 – 128) والدوران (ص 129 – 151).
export const chapters: SciChapter[] = [
  {
    key: 'bio-2-1',
    unit: 2,
    n: 1,
    title: 'الهضم لدى الإنسان',
    pages: [113, 128],
    lessons: [
      { id: 'bio-2-1-1', title: 'السبيل الهضمي', pages: [114, 120] },
      { id: 'bio-2-1-2', title: 'الغدد الهاضمة والامتصاص', pages: [121, 128] },
    ],
  },
  {
    key: 'bio-2-2',
    unit: 2,
    n: 2,
    title: 'الدوران لدى الإنسان',
    pages: [129, 151],
    lessons: [
      { id: 'bio-2-2-1', title: 'جهاز الدوران الدموي', pages: [130, 134] },
      { id: 'bio-2-2-2', title: 'ضربات القلب ودورتا الدم', pages: [135, 138] },
      { id: 'bio-2-2-3', title: 'الدم', pages: [139, 143] },
      { id: 'bio-2-2-4', title: 'الزمر الدموية ونقل الدم', pages: [144, 148] },
      { id: 'bio-2-2-5', title: 'جهاز الدوران البلغمي', pages: [149, 151] },
    ],
  },
]

export const lessons: LessonContent[] = [bio_2_1_1, bio_2_1_2, bio_2_2_1, bio_2_2_2, bio_2_2_3, bio_2_2_4, bio_2_2_5]
