import { createContext } from 'react'
import type { LessonContent } from '../types'

/** «تعلّم» الدرس من الكتاب: بيطلع بآخر كل شرح */
export const RulesContext = createContext<LessonContent['rules'] | null>(null)

/**
 * كل إجابة بتنسجّل هون مع درجتها. `scoring` بيطفى لما البند يرجع بآخر القسم:
 * الدرجة بتنحسب من أول محاولة بس، متل الامتحان.
 * gained: بأسئلة العلوم الجواب ممكن يكون نصّه صح (بندين من تلاتة): ok = false بس الطالب بياخد gained.
 */
export const AnswerContext = createContext<{ record: (ok: boolean, mark: number, gained?: number) => void; scoring: boolean; exam?: boolean }>({
  record: () => {},
  scoring: true,
})
// exam: وضع الامتحان — بلا «لا أعرف» وبلا شرح، المراجعة بآخر الورقة
