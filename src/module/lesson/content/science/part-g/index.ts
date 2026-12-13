import type { LessonContent, SciChapter } from '../../../types'
import { bio_3_1_1 } from './bio-3-1-1'
import { bio_3_1_2 } from './bio-3-1-2'
import { bio_3_1_3 } from './bio-3-1-3'
import { bio_3_2_1 } from './bio-3-2-1'
import { bio_3_2_2 } from './bio-3-2-2'
import { bio_3_2_3 } from './bio-3-2-3'
import { bio_3_eval } from './bio-3-eval'
import { bio_4_1_1 } from './bio-4-1-1'
import { bio_4_1_2 } from './bio-4-1-2'
import { bio_4_2_1 } from './bio-4-2-1'
import { bio_4_eval } from './bio-4-eval'

// part-g: الوحدة الثالثة «علم الوراثة والتكاثر» (ص 176 – 214) والوحدة الرابعة «النبات والبيئة» (ص 216 – 231).
// ملاحظة: «نحو حياة جديدة» تنتهي بتقويمها ص 212، وتقويم الوحدة الثالثة ص 213 – 214 فقط.
// فصل التكاثر لدى النباتات البذريّة بلا دروس بالكتاب، فقسمناه حسب عنوانيه (عاريات / مغلّفات البذور).
export const chapters: SciChapter[] = [
  {
    key: 'bio-3-1',
    unit: 3,
    n: 1,
    title: 'الوراثة',
    pages: [177, 193],
    lessons: [
      { id: 'bio-3-1-1', title: 'الصبغيّات كتاب الحياة', pages: [178, 182] },
      { id: 'bio-3-1-2', title: 'الانقسام الخلويّ', pages: [183, 188] },
      { id: 'bio-3-1-3', title: 'صفات الكائن الحيّ والوراثة', pages: [189, 193] },
    ],
  },
  {
    key: 'bio-3-2',
    unit: 3,
    n: 2,
    title: 'أجهزة التكاثر عند الإنسان',
    pages: [194, 212],
    lessons: [
      { id: 'bio-3-2-1', title: 'الجهاز التناسليّ الذكريّ', pages: [195, 200] },
      { id: 'bio-3-2-2', title: 'الجهاز التناسليّ الأنثويّ', pages: [201, 205] },
      { id: 'bio-3-2-3', title: 'نحو حياة جديدة', pages: [206, 212] },
    ],
  },
  {
    key: 'bio-3-eval',
    unit: 3,
    n: 9,
    title: 'تقويم الوحدة الثالثة',
    pages: [213, 214],
    lessons: [{ id: 'bio-3-eval', title: 'تقويم الوحدة الثالثة', pages: [213, 214] }],
  },
  {
    key: 'bio-4-1',
    unit: 4,
    n: 1,
    title: 'التكاثر لدى النباتات البذريّة (الزهريّة)',
    pages: [217, 225],
    lessons: [
      { id: 'bio-4-1-1', title: 'التكاثر لدى عاريات البذور', pages: [217, 220] },
      { id: 'bio-4-1-2', title: 'التكاثر لدى مغلّفات البذور', pages: [221, 225] },
    ],
  },
  {
    key: 'bio-4-2',
    unit: 4,
    n: 2,
    title: 'التلوّث – أشكاله – بعض الأمراض المرتبطة بالتلوّث',
    pages: [226, 229],
    lessons: [{ id: 'bio-4-2-1', title: 'التلوّث – أشكاله – بعض الأمراض المرتبطة بالتلوّث', pages: [226, 229] }],
  },
  {
    key: 'bio-4-eval',
    unit: 4,
    n: 9,
    title: 'تقويم الوحدة الرابعة',
    pages: [230, 231],
    lessons: [{ id: 'bio-4-eval', title: 'تقويم الوحدة الرابعة', pages: [230, 231] }],
  },
]

export const lessons: LessonContent[] = [
  bio_3_1_1,
  bio_3_1_2,
  bio_3_1_3,
  bio_3_2_1,
  bio_3_2_2,
  bio_3_2_3,
  bio_3_eval,
  bio_4_1_1,
  bio_4_1_2,
  bio_4_2_1,
  bio_4_eval,
]
