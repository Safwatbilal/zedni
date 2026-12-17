import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { LESSONS } from './content'
import { recordSection } from '@/module/progress/sync'

// تقدّم الطالب بأقسام الدروس، محفوظ بالجهاز، وللمحتوى المحمّل بيتزامن مع الباك اند (module/progress/sync.ts).
// The key is the section id when the content has ids (downloaded: `rel-1-1.q4`), so a score survives content updates;
// bundled content still uses `${lessonId}:${sectionIndex}`.

/** درجة القسم متل الامتحان: score من max */
export type Score = { score: number; max: number; /** وقت آخر مرة خلص فيها القسم (للخطة اليومية والتقرير الأسبوعي) */ at?: number }
type Progress = {
  sections: Record<string, Score>
  /** آخر درس تدرّب فيه الطالب (لكرت «تابع» بالرئيسية) */
  last?: string
  save: (key: string, score: Score) => void
  /** Scores from the backend (new phone): the newer finish wins per section. */
  merge: (from: Record<string, Score>) => void
}

const sectionId = (lessonId: string, section: number) => (LESSONS[lessonId]?.sections[section] as { id?: string } | undefined)?.id

export const sectionKey = (lessonId: string, section: number) => sectionId(lessonId, section) ?? `${lessonId}:${section}`

/** The lesson a section key belongs to (both key forms). */
export const lessonOfKey = (key: string) => key.split(/[:.]/)[0]

export const useProgress = create<Progress>()(
  persist(
    (set) => ({
      sections: {},
      save: (key, score) => {
        const at = Date.now()
        set((s) => ({ sections: { ...s.sections, [key]: { ...score, at } }, last: lessonOfKey(key) }))
        if (key.includes('.')) recordSection({ sectionId: key, lessonId: lessonOfKey(key), score: score.score, max: score.max, at })
      },
      merge: (from) =>
        set((s) => {
          const sections = { ...s.sections }
          for (const [k, v] of Object.entries(from)) if (!sections[k] || (v.at ?? 0) > (sections[k].at ?? 0)) sections[k] = v
          return { sections }
        }),
    }),
    // نسخة 2: الدرجات بدل عدد الإجابات، والتقدّم القديم بينمسح
    { name: 'zedni:progress', version: 2, migrate: () => ({ sections: {} }) as never },
  ),
)

/** Downloaded lessons arrived: move scores saved under the old `${lessonId}:${i}` key to the section id. */
export function migrateSectionKeys(lessonIds: string[]) {
  const cur = useProgress.getState().sections
  let moved: Record<string, Score> | undefined
  for (const lid of lessonIds)
    LESSONS[lid]?.sections.forEach((_, i) => {
      const old = `${lid}:${i}`
      const id = sectionId(lid, i)
      if (!id || !cur[old]) return
      moved ??= { ...cur }
      if (!moved[id]) moved[id] = cur[old]
      delete moved[old]
    })
  if (moved) useProgress.setState({ sections: moved })
}
