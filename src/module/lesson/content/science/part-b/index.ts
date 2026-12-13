import type { LessonContent, SciChapter } from '../../../types'
import { bio_1_2_1 } from './bio-1-2-1'
import { bio_1_2_2 } from './bio-1-2-2'
import { bio_1_2_3 } from './bio-1-2-3'
import { bio_1_2_4 } from './bio-1-2-4'
import { bio_1_2_5 } from './bio-1-2-5'

// part-b: الوحدة الأولى، الفصل الثاني «الجهاز العصبيّ لدى الإنسان» (ص 27 – 51).
export const chapters: SciChapter[] = [
  {
    key: 'bio-1-2',
    unit: 1,
    n: 2,
    title: 'الجهاز العصبيّ لدى الإنسان',
    pages: [27, 51],
    lessons: [
      { id: 'bio-1-2-1', title: 'الجهاز العصبيّ لدى الإنسان وبنية الدماغ', pages: [28, 32] },
      { id: 'bio-1-2-2', title: 'النخاع الشوكيّ', pages: [33, 36] },
      { id: 'bio-1-2-3', title: 'النسيج العصبيّ', pages: [37, 40] },
      { id: 'bio-1-2-4', title: 'وظائف الجهاز العصبيّ المركزيّ', pages: [41, 45] },
      { id: 'bio-1-2-5', title: 'الجهاز العصبيّ المحيطيّ الطرفيّ', pages: [46, 51] },
    ],
  },
]

export const lessons: LessonContent[] = [bio_1_2_1, bio_1_2_2, bio_1_2_3, bio_1_2_4, bio_1_2_5]
