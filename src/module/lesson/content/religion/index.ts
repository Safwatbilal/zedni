import type { LessonContent } from '../../types'
import { toReligionLesson } from './book'
import { RELIGION_LESSON_LIST } from './lessons'

// The app no longer bundles these lessons: they are downloaded (module/content). This file is only for
// scripts (export-content.ts) and validators. The book structure the app needs lives in book.ts.
export { RELIGION_BOOK_UNITS, RELIGION_CHAPTERS, toReligionLesson } from './book'

export const RELIGION_LESSONS: LessonContent[] = RELIGION_LESSON_LIST.map(toReligionLesson)
