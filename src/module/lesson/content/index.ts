import type { LessonContent } from '../types'
import { alg_1_1 } from './alg-1-1'
import { alg_1_2 } from './alg-1-2'
import { alg_1_3 } from './alg-1-3'
import { alg_1_4 } from './alg-1-4'
import { alg_1_ex } from './alg-1-ex'
import { alg_2_1 } from './alg-2-1'
import { alg_2_2 } from './alg-2-2'
import { alg_2_3 } from './alg-2-3'
import { alg_2_ex } from './alg-2-ex'
import { alg_3_1 } from './alg-3-1'
import { alg_3_2 } from './alg-3-2'
import { alg_3_3 } from './alg-3-3'
import { alg_3_ex } from './alg-3-ex'
import { alg_4_1 } from './alg-4-1'
import { alg_4_2 } from './alg-4-2'
import { alg_4_3 } from './alg-4-3'
import { alg_4_ex } from './alg-4-ex'
import { alg_5_1 } from './alg-5-1'
import { alg_5_2 } from './alg-5-2'
import { alg_5_ex } from './alg-5-ex'
import { alg_6_1 } from './alg-6-1'
import { alg_6_2 } from './alg-6-2'
import { alg_6_3 } from './alg-6-3'
import { alg_6_4 } from './alg-6-4'
import { alg_6_ex } from './alg-6-ex'
import { geo_1_1 } from './geo-1-1'
import { geo_1_2 } from './geo-1-2'
import { geo_1_3 } from './geo-1-3'
import { geo_1_4 } from './geo-1-4'
import { geo_1_ex } from './geo-1-ex'
import { geo_2_1 } from './geo-2-1'
import { geo_2_2 } from './geo-2-2'
import { geo_2_3 } from './geo-2-3'
import { geo_2_ex } from './geo-2-ex'
import { geo_3_1 } from './geo-3-1'
import { geo_3_2 } from './geo-3-2'
import { geo_3_3 } from './geo-3-3'
import { geo_3_ex } from './geo-3-ex'
import { geo_4_1 } from './geo-4-1'
import { geo_4_2 } from './geo-4-2'
import { geo_4_3 } from './geo-4-3'
import { geo_4_ex } from './geo-4-ex'
import { toExamForm } from './math-exam'
import { splitBigLabels } from './split-labels'
import { SCIENCE_LESSONS } from './science'
import { PHYSCHEM_LESSONS } from './physchem'
import { SOCIAL_LESSONS } from './social'
import { ENGLISH_LESSONS } from './english'
import { ARABIC_LESSONS } from './arabic'
import { FRENCH_LESSONS } from './french'

/** الدروس اللي إلها تمارين جاهزة (والـ «تمرينات ومسائل» تبع كل وحدة كمان) */
export const LESSONS: Record<string, LessonContent> = Object.fromEntries(
  [
    // الرياضيات: أقسام كل درس = أقسام ورقة الامتحان (math-exam.ts)
    ...[
    alg_1_1,
    alg_1_2,
    alg_1_3,
    alg_1_4,
    alg_1_ex,
    alg_2_1,
    alg_2_2,
    alg_2_3,
    alg_2_ex,
    alg_3_1,
    alg_3_2,
    alg_3_3,
    alg_3_ex,
    alg_4_1,
    alg_4_2,
    alg_4_3,
    alg_4_ex,
    alg_5_1,
    alg_5_2,
    alg_5_ex,
    alg_6_1,
    alg_6_2,
    alg_6_3,
    alg_6_4,
    alg_6_ex,
    geo_1_1,
    geo_1_2,
    geo_1_3,
    geo_1_4,
    geo_1_ex,
    geo_2_1,
    geo_2_2,
    geo_2_3,
    geo_2_ex,
    geo_3_1,
    geo_3_2,
    geo_3_3,
    geo_3_ex,
    geo_4_1,
    geo_4_2,
    geo_4_3,
    geo_4_ex,
    ].map(toExamForm),
    // العلوم (علم الأحياء): دروسها من science/
    ...SCIENCE_LESSONS,
    // Religion is not bundled: its lessons are downloaded and added at launch (module/content/store.ts)
    // الفيزياء والكيمياء: دروسها من physchem/ وأقسامها أجزاء ورقة الفحص
    ...PHYSCHEM_LESSONS,
    ...SOCIAL_LESSONS,
    // الإنكليزي: دروسها من english/ وأقسامها أجزاء ورقة الفحص (A – F)
    ...ENGLISH_LESSONS,
    // العربي: دروسها من arabic/ وأقسامها أجزاء ورقة الفحص (13 جزء)
    ...ARABIC_LESSONS,
    // الفرنسي: دروسها من french/ وأقسامها أجزاء ورقة الفحص (6 أجزاء)
    ...FRENCH_LESSONS,
  ]
    .map(splitBigLabels)
    .map((l) => [l.id, l]),
)
