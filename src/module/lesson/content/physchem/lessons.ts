import type { LessonContent } from '../../types'
import { phy_1_1 } from './phy-1-1'
import { phy_1_2 } from './phy-1-2'
import { phy_1_3 } from './phy-1-3'
import { phy_1_eval } from './phy-1-eval'
import { phy_2_1 } from './phy-2-1'
import { phy_2_2 } from './phy-2-2'
import { phy_2_3 } from './phy-2-3'
import { phy_2_4 } from './phy-2-4'
import { phy_2_eval } from './phy-2-eval'
import { phy_3_1 } from './phy-3-1'
import { phy_3_2 } from './phy-3-2'
import { phy_3_eval } from './phy-3-eval'
import { chem_4_1 } from './chem-4-1'
import { chem_4_2 } from './chem-4-2'
import { chem_4_3 } from './chem-4-3'
import { chem_4_4 } from './chem-4-4'
import { chem_4_5 } from './chem-4-5'
import { chem_4_eval } from './chem-4-eval'
import { chem_5_1 } from './chem-5-1'
import { chem_5_2 } from './chem-5-2'
import { chem_5_3 } from './chem-5-3'
import { chem_5_eval } from './chem-5-eval'
import { chem_6_1 } from './chem-6-1'

// دروس الفيزياء والكيمياء الجاهزة، بترتيب الكتاب. كل درس ملف phy-<الوحدة>-<الدرس>.ts أو chem-….ts
// المرجع: research/physics-grade9/notes/*.md و research/physics-grade9/CONTENT-SPEC.md

export const PHYSCHEM_LESSON_LIST: LessonContent[] = [
  phy_1_1,
  phy_1_2,
  phy_1_3,
  phy_1_eval,
  phy_2_1,
  phy_2_2,
  phy_2_3,
  phy_2_4,
  phy_2_eval,
  phy_3_1,
  phy_3_2,
  phy_3_eval,
  chem_4_1,
  chem_4_2,
  chem_4_3,
  chem_4_4,
  chem_4_5,
  chem_4_eval,
  chem_5_1,
  chem_5_2,
  chem_5_3,
  chem_5_eval,
  chem_6_1,
]
