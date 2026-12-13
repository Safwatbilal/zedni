import { createContext } from 'react'
import type { LessonContent } from '../types'

/** نص سطر القسم فوق البند (متل «اختر الإجابة الصحيحة في كلّ ممّا يأتي»): ItemHead ما بيعيد نوع السؤال إذا مكتوب فيه */
export const HeadTextContext = createContext('')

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

/**
 * عرض الدرجات (افتراضي نعم). مواد بلا سلّم رسمي (الفيزياء والكيمياء) بلا درجات أبداً:
 * النتيجة بعدد الإجابات الصحيحة بس.
 */
export const MarksContext = createContext(true)

/** مادة بلا درجات؟ (دروس الفيزياء والكيمياء phy-/chem-) */
export const noMarksLesson = (lessonId: string) => lessonId.startsWith('phy-') || lessonId.startsWith('chem-')

/** البند جوّا ورقة الامتحان (حل سؤال من الورقة): الرأس متل الورقة المطبوعة بلا شيبسات */
export const PaperContext = createContext(false)

/** البند عم ينحل جوّا الورقة تحت سؤالو (مو بشاشة لحالو): بلا سكرول خاص وبلا شريط لازق تحت */
export const InlineContext = createContext(false)

/** بالورقة: مكان أيقونات «أظهر الحل» والصوت بالشريط الثابت تحت */
export const RevealSlotContext = createContext<HTMLElement | null>(null)

/** بالورقة: مكان أزرار البند («تحقّق») بالشريط الثابت تحت */
export const DockSlotContext = createContext<HTMLElement | null>(null)
