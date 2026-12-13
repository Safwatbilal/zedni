import type { LessonContent, SciChapter } from '../../../types'
import { bio_2_3_1 } from './bio-2-3-1'
import { bio_2_4_1 } from './bio-2-4-1'
import { bio_2_4_2 } from './bio-2-4-2'
import { bio_2_5_1 } from './bio-2-5-1'
import { bio_2_eval } from './bio-2-eval'

// الجزء f: الوحدة الثانية (وظائف التغذية) – التنفّس، الإطراح، صحّة وظائف التغذية، وتقويم الوحدة.
export const chapters: SciChapter[] = [
  {
    key: 'bio-2-3',
    unit: 2,
    n: 3,
    title: 'التنفّس لدى الإنسان',
    pages: [152, 158],
    lessons: [{ id: 'bio-2-3-1', title: 'التنفّس لدى الإنسان', pages: [152, 158] }],
  },
  {
    key: 'bio-2-4',
    unit: 2,
    n: 4,
    title: 'الإطراح عند الإنسان',
    pages: [159, 169],
    lessons: [
      { id: 'bio-2-4-1', title: 'الاستقلاب', pages: [160, 164] },
      { id: 'bio-2-4-2', title: 'بنية الكلية وآليّة عملها', pages: [165, 169] },
    ],
  },
  {
    key: 'bio-2-5',
    unit: 2,
    n: 5,
    title: 'صحّة وظائف التغذية',
    pages: [170, 173],
    lessons: [{ id: 'bio-2-5-1', title: 'صحّة وظائف التغذية', pages: [170, 173] }],
  },
  {
    key: 'bio-2-eval',
    unit: 2,
    n: 9,
    title: 'تقويم الوحدة الثانية',
    pages: [174, 174],
    lessons: [{ id: 'bio-2-eval', title: 'تقويم الوحدة الثانية', pages: [174, 174] }],
  },
]

export const lessons: LessonContent[] = [bio_2_3_1, bio_2_4_1, bio_2_4_2, bio_2_5_1, bio_2_eval]
