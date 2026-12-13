import { cn } from '@/lib/utils'
import type { Status } from '../grade'
import type { Img } from '../types'

// ستايل أسئلة العلوم (بلا مكوّنات، كرمال ملفات المكوّنات تضل مكوّنات بس)

/** ألوان الخانة حسب حالتها (idle = لسا ما انبعت) */
export const statusClass = (s: Status | 'idle') =>
  cn(
    s === 'idle' && 'border-ink/20 bg-surface text-ink',
    s === 'ok' && 'border-good-strong bg-good-soft text-good',
    s === 'wrong' && 'border-bad bg-bad-soft text-bad',
    s === 'missing' && 'border-ink/20 bg-ink/8 text-ink-3',
  )

export const imgSrc = (img: Img) => (/^(https?:|\/|data:)/.test(img.src) ? img.src : `/${img.src}`)

