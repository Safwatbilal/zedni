import { useQuery } from '@tanstack/react-query'
import { api } from '@/lib/api'
import type { Grade } from '@/module/auth/types'
import { EXAM_DATE } from './data'

// The exam date the home countdown counts to: set from the admin console (موعد الامتحان), no app update.
// GET /exam-dates/ → [{ grade, at, approximate }] (admin-zedni docs/backend-exam-dates.md).
// The last answer is kept on the device so the countdown is right at once and offline;
// before the first answer (or if the endpoint is missing) it falls back to EXAM_DATE in data.ts.

export type ExamDate = { grade: Grade; at: string; approximate: boolean }

const KEY = 'zedni:exam-dates'

function saved(): ExamDate[] | undefined {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as ExamDate[]) : undefined
  } catch {
    return undefined
  }
}

export function useExamDate(grade: Grade): { at: string; approximate: boolean } {
  const { data } = useQuery({
    queryKey: ['exam-dates'],
    queryFn: async () => {
      const { data } = await api.get<ExamDate[]>('/exam-dates/')
      localStorage.setItem(KEY, JSON.stringify(data))
      return data
    },
    initialData: saved,
    // The saved copy shows at once, a fresh one is still fetched
    initialDataUpdatedAt: 0,
    staleTime: 30 * 60_000,
    retry: 1,
  })
  const row = data?.find((d) => d.grade === grade)
  return row ?? { at: EXAM_DATE[grade], approximate: true }
}
