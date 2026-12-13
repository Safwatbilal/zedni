import type { Paper } from '../paper'
import { paper_2018 } from './2018'
import { paper_2019_aleppo } from './2019-aleppo'
import { paper_2019_damascus } from './2019-damascus'
import { paper_2019_daraa } from './2019-daraa'
import { paper_2019_deir_ezzor } from './2019-deir-ezzor'
import { paper_2019_hama } from './2019-hama'
import { paper_2019_hasakah } from './2019-hasakah'
import { paper_2019_homs } from './2019-homs'
import { paper_2019_idlib } from './2019-idlib'
import { paper_2019_latakia } from './2019-latakia'
import { paper_2019_quneitra } from './2019-quneitra'
import { paper_2019_raqqa } from './2019-raqqa'
import { paper_2019_rif_dimashq } from './2019-rif-dimashq'
import { paper_2019_sweida } from './2019-sweida'
import { paper_2019_tartus } from './2019-tartus'
import { paper_2020 } from './2020'
import { paper_2021 } from './2021'
import { paper_2022 } from './2022'
import { paper_2023 } from './2023'
import { paper_2024 } from './2024'
import { paper_2025 } from './2025'
import { paper_2026 } from './2026'
import { paper_model_2026 } from './model-2026'

/** أوراق الدورات الكاملة، الأحدث أولاً (2019 ورقة لكل محافظة) */
export const PAPERS: Paper[] = [
  paper_2026,
  paper_model_2026,
  paper_2025,
  paper_2024,
  paper_2023,
  paper_2022,
  paper_2021,
  paper_2020,
  paper_2019_damascus,
  paper_2019_rif_dimashq,
  paper_2019_aleppo,
  paper_2019_homs,
  paper_2019_hama,
  paper_2019_idlib,
  paper_2019_latakia,
  paper_2019_tartus,
  paper_2019_daraa,
  paper_2019_sweida,
  paper_2019_quneitra,
  paper_2019_deir_ezzor,
  paper_2019_hasakah,
  paper_2019_raqqa,
  paper_2018,
]

export const paperById = (id: string) => PAPERS.find((p) => p.id === id)

/** كل أسئلة الدورات اللي بتختبر درس معيّن، الأحدث أولاً (لـ «أسئلة الدورات على هذا الدرس») */
export const questionsFor = (lessonId: string) =>
  PAPERS.flatMap((paper) => paper.parts.flatMap((part) => part.questions.filter((q) => q.lessons.includes(lessonId)).map((q) => ({ paper, q }))))
