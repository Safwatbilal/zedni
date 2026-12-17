import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Item } from '@/module/lesson/types'

/**
 * Per-question state for the student (case 7 of docs/backend-content.md):
 *   wrong     the last answer was wrong
 *   once      answered right once (or several times on the same day)
 *   mastered  answered right on two different days
 * No entry = new. Every question always comes back; the state only adds a note in practice.
 * Keyed by the question id, so only downloaded content (which has ids) has states.
 */
export type QState = 'wrong' | 'once' | 'mastered'
export type QStateEntry = { s: QState; /** day of the first right answer (once) */ day?: string; /** answeredAt of the last answer */ at: number }

/** The student's calendar day on the phone. */
export const dayOf = (t: number) => {
  const d = new Date(t)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

/** One answer applied to a state. Answers older than the state are ignored (they arrive late from another phone). */
export function nextState(cur: QStateEntry | undefined, correct: boolean, at: number): QStateEntry {
  if (cur && at < cur.at) return cur
  if (!correct) return { s: 'wrong', at }
  const day = dayOf(at)
  if (cur?.s === 'mastered') return { s: 'mastered', at }
  if (cur?.s === 'once' && cur.day && cur.day !== day) return { s: 'mastered', at }
  if (cur?.s === 'once') return { ...cur, at }
  return { s: 'once', day, at }
}

/** The question's id, when it has one (downloaded content). */
export const itemId = (item: Item): string | undefined => (item as { id?: string }).id

type States = {
  items: Record<string, QStateEntry>
  apply: (id: string, correct: boolean, at: number) => void
  /** States from the backend (new phone, reinstall): the newer one wins per question. */
  merge: (from: Record<string, QStateEntry>) => void
}

export const useQStates = create<States>()(
  persist(
    (set) => ({
      items: {},
      apply: (id, correct, at) => set((s) => ({ items: { ...s.items, [id]: nextState(s.items[id], correct, at) } })),
      merge: (from) =>
        set((s) => {
          const items = { ...s.items }
          for (const [id, e] of Object.entries(from)) if (!items[id] || e.at > items[id].at) items[id] = e
          return { items }
        }),
    }),
    { name: 'zedni:qstates' },
  ),
)

/** How many of these questions are mastered. */
export const masteredCount = (items: Item[], states: Record<string, QStateEntry>) =>
  items.filter((it) => {
    const id = itemId(it)
    return !!id && states[id]?.s === 'mastered'
  }).length
