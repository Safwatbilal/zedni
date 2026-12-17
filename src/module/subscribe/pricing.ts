import { useQuery } from '@tanstack/react-query'
import { api } from '@/lib/api'
import type { Grade } from '@/module/auth/types'
import { SUBJECT_PRICE, SUBJECTS_BY_GRADE, type SubjectId } from '@/module/home/data'

// The grade's subjects from the backend: each with its price and, if one is running, its discount.
// GET /subjects/?grade=<grade> (admin-zedni docs/backend-prices.md and backend-discounts.md).
// Prices and discounts are set from the admin console. The last answer is kept on the device;
// before the first one (or if the request fails) the prices in data.ts are used, with no discount.

/** The running discount on a subject (the one giving the lowest price), as the backend sends it. Discounts end by date only. */
export type SubjectDiscount = {
  id: number
  /** percent: `percent` off. amount: a sum off set by the admin (price − finalPrice). */
  type: 'percent' | 'amount'
  percent?: number
  /** What the student pays now. */
  finalPrice: number
  endsAt: string
}

/** One page of the official exam with its answers (a photo of the paper), in order */
export type SolutionPage = { url: string; width: number; height: number }

/**
 * The subject's own exam (backend-ready-subject-exam-and-solution.md §2). upcoming: before the paper (or no date);
 * started: the paper began, no solution yet; ended: the team published the solution. Only the server knows ended,
 * and it can go back (unpublished by mistake), so the latest answer always wins.
 */
export type SubjectExam = {
  at: string | null
  state: 'upcoming' | 'started' | 'ended'
  solution: { publishedAt: string; pages: SolutionPage[] } | null
}

// The response also has `name`, `icon` and `image` per subject, and a `bundle` the app doesn't sell (no bundle).
type ApiSubject = { id: SubjectId; price: number; discount: SubjectDiscount | null; forSale?: boolean; exam?: SubjectExam }
type SubjectsResponse = { subjects: ApiSubject[] }

/** `final` < `price` = discounted: show `price` struck and `final` beside it. */
export type PriceLine = { price: number; final: number; discount?: SubjectDiscount }

export type Pricing = {
  subject: (id: SubjectId) => PriceLine
  /** A running discount by id (a discount ad reads its percent here: the ad itself carries no numbers) */
  discount: (id: number) => SubjectDiscount | undefined
  /** The subject's exam, once the backend sends it (upcoming flips to started by the phone's clock) */
  exam: (id: SubjectId) => SubjectExam | undefined
  /** Still sold? No from the moment its paper starts: then no «اشترك» anywhere for it */
  forSale: (id: SubjectId) => boolean
}

const key = (grade: Grade) => `zedni:subjects:${grade}`

function saved(grade: Grade): SubjectsResponse | undefined {
  try {
    const raw = localStorage.getItem(key(grade))
    return raw ? (JSON.parse(raw) as SubjectsResponse) : undefined
  } catch {
    return undefined
  }
}

const fallback = (grade: Grade): SubjectsResponse => ({
  subjects: SUBJECTS_BY_GRADE[grade].map((s) => ({ id: s.id, price: SUBJECT_PRICE, discount: null })),
})

/** The paper's start has passed on the phone's clock: started, without waiting for the next answer (only the server knows ended) */
const examNow = (exam: SubjectExam | undefined): SubjectExam | undefined =>
  exam && exam.state === 'upcoming' && exam.at && Date.parse(exam.at) <= Date.now() ? { ...exam, state: 'started' } : exam

/** Unknown subject or no answer yet: sold. Otherwise the server's forSale, and not once the paper started (phone clock) */
const rowForSale = (row: ApiSubject | undefined) => !row || (row.forSale !== false && (!row.exam || examNow(row.exam)?.state === 'upcoming'))

/** For code outside React (the subscribe sheet opening by itself): the last answer saved on the phone */
export const isForSale = (grade: Grade, id: SubjectId) => rowForSale(saved(grade)?.subjects.find((s) => s.id === id))

/** A discount that already ended (by date) on the device's clock is ignored until the next answer. */
const line = (price: number, discount: SubjectDiscount | null): PriceLine =>
  discount && discount.finalPrice < price && Date.parse(discount.endsAt) > Date.now()
    ? { price, final: discount.finalPrice, discount }
    : { price, final: price }

export function usePricing(grade: Grade): Pricing {
  const { data = fallback(grade) } = useQuery({
    queryKey: ['subjects', grade],
    queryFn: async () => {
      const { data } = await api.get<SubjectsResponse>('/subjects/', { params: { grade } })
      localStorage.setItem(key(grade), JSON.stringify(data))
      return data
    },
    initialData: () => saved(grade),
    initialDataUpdatedAt: 0,
    // Discounts end by date or by count, so this is asked again often
    staleTime: 5 * 60_000,
    retry: 1,
  })
  return {
    subject: (id) => {
      const row = data.subjects.find((s) => s.id === id)
      return row ? line(row.price, row.discount) : { price: SUBJECT_PRICE, final: SUBJECT_PRICE }
    },
    discount: (id) => data.subjects.find((s) => s.discount?.id === id)?.discount ?? undefined,
    exam: (id) => examNow(data.subjects.find((s) => s.id === id)?.exam),
    forSale: (id) => rowForSale(data.subjects.find((s) => s.id === id)),
  }
}

/** Several lines added up (a pick of subjects). */
export const sumLines = (lines: PriceLine[]): PriceLine => lines.reduce((a, l) => ({ price: a.price + l.price, final: a.final + l.final }), { price: 0, final: 0 })
