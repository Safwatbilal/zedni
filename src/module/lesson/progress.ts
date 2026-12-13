import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// تقدّم الطالب بأقسام الدروس، محفوظ بالجهاز (لحد ما يجي الباك إند).
// المفتاح: `${lessonId}:${sectionIndex}`

/** درجة القسم متل الامتحان: score من max */
type Score = { score: number; max: number; /** وقت آخر مرة خلص فيها القسم (للخطة اليومية والتقرير الأسبوعي) */ at?: number }
type Progress = {
  sections: Record<string, Score>
  /** آخر درس تدرّب فيه الطالب (لكرت «تابع» بالرئيسية) */
  last?: string
  save: (key: string, score: Score) => void
}

export const sectionKey = (lessonId: string, section: number) => `${lessonId}:${section}`

export const useProgress = create<Progress>()(
  persist(
    (set) => ({
      sections: {},
      save: (key, score) => set((s) => ({ sections: { ...s.sections, [key]: { ...score, at: Date.now() } }, last: key.split(':')[0] })),
    }),
    // نسخة 2: الدرجات بدل عدد الإجابات، والتقدّم القديم بينمسح
    { name: 'miras:progress', version: 2, migrate: () => ({ sections: {} }) as never },
  ),
)
