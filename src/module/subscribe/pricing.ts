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

// The response also has `name`, `icon` and `image` per subject, and a `bundle` the app doesn't sell (no bundle).
type ApiSubject = { id: SubjectId; price: number; discount: SubjectDiscount | null }
type SubjectsResponse = { subjects: ApiSubject[] }

/** `final` < `price` = discounted: show `price` struck and `final` beside it. */
export type PriceLine = { price: number; final: number; discount?: SubjectDiscount }

export type Pricing = {
  subject: (id: SubjectId) => PriceLine
  /** A running discount by id (a discount ad reads its percent here: the ad itself carries no numbers) */
  discount: (id: number) => SubjectDiscount | undefined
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
  }
}

/** Several lines added up (a pick of subjects). */
export const sumLines = (lines: PriceLine[]): PriceLine => lines.reduce((a, l) => ({ price: a.price + l.price, final: a.final + l.final }), { price: 0, final: 0 })
