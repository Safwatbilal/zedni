import type { LessonContent, SciChapter } from '../../../types'
import { bio_1_3_1 } from './bio-1-3-1'
import { bio_1_3_2 } from './bio-1-3-2'
import { bio_1_5_1 } from './bio-1-5-1'
import { bio_1_eval } from './bio-1-eval'

// part-c: الوحدة الأولى — الفصل 3 (الغدد الصمّ)، الفصل 5 (صحّة أجهزة الدعامة والتنسيق)، وتقويم الوحدة الأولى.
// العناوين والصفحات متل فهرس الكتاب (ص 3).
export const chapters: SciChapter[] = [
  {
    key: 'bio-1-3',
    unit: 1,
    n: 3,
    title: 'الغدد الصمّ',
    pages: [52, 62],
    lessons: [
      { id: 'bio-1-3-1', title: 'الغدد الصمّ وهرموناتها', pages: [53, 58] },
      { id: 'bio-1-3-2', title: 'اضطرابات الغدد الصمّ', pages: [59, 62] },
    ],
  },
  {
    key: 'bio-1-5',
    unit: 1,
    n: 5,
    title: 'صحّة أجهزة الدعامة والتنسيق',
    pages: [103, 107],
    lessons: [{ id: 'bio-1-5-1', title: 'صحّة أجهزة الدعامة والتنسيق', pages: [103, 107] }],
  },
  {
    key: 'bio-1-eval',
    unit: 1,
    n: 9,
    title: 'تقويم الوحدة الأولى',
    pages: [108, 110],
    lessons: [{ id: 'bio-1-eval', title: 'تقويم الوحدة الأولى', pages: [108, 110] }],
  },
]

export const lessons: LessonContent[] = [bio_1_3_1, bio_1_3_2, bio_1_5_1, bio_1_eval]
