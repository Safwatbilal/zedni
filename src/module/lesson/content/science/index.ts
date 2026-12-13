import type { LessonContent, SciChapter } from '../../types'
import { groupByExam, ORDINAL } from './exam-questions'

// علم الأحياء – التاسع: كل جزء (part-a … part-g) بيصدّر فصوله ودروسه، وهون بينجمعوا.
// الأجزاء بتنضاف لهون لما تخلص.

import * as partA from './part-a'
import * as partB from './part-b'
import * as partC from './part-c'
import * as partD from './part-d'
import * as partE from './part-e'
import * as partF from './part-f'
import * as partG from './part-g'

const PARTS: { chapters: SciChapter[]; lessons: LessonContent[] }[] = [partA, partB, partC, partD, partE, partF, partG]

/** فصول الكتاب بالترتيب (الوحدة ثم الفصل) */
export const SCIENCE_CHAPTERS: SciChapter[] = PARTS.flatMap((p) => p.chapters).sort(
  (a, b) => a.unit - b.unit || a.n - b.n,
)

/**
 * أقسام الدرس = أسئلة النموذج الاسترشادي (السؤال الأول: اختر … السؤال الثامن: تفكير ناقد)، بترتيب الورقة.
 * كل بنود الدرس (بترتيب الكتاب) بتتوزّع على أسئلتها، والسؤال اللي ما إله بنود بالدرس ما بيطلع.
 */
export const SCIENCE_LESSONS: LessonContent[] = PARTS.flatMap((p) => p.lessons).map((l) => ({
  ...l,
  sections: groupByExam(l.sections.flatMap((s) => s.items)).map(({ q, items }) => ({
    title: `السؤال ${ORDINAL[q.n - 1]}: ${q.title}`,
    page: l.pages,
    hint: `بالفحص ${q.marks} درجة`,
    items,
  })),
}))
