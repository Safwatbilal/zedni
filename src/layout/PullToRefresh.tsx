import { useEffect, useRef, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { anySheetOpen } from '@/hooks/use-back-button'
import { useT } from '@/lib/i18n'
import { cn } from '@/lib/utils'

// اسحب لتحت لتحدّث (منقولة من سيريوس): بأول الصفحة، اسحب والدائرة بتلحق إصبعك،
// وإذا فلّتت بعد الحد كل البيانات المعروضة بالصفحة بتنعاد تنجاب. باللمس بس، الماوس ما بيتأثر.

/** مشوار الإصبع بينقسم على 2 وبيوقف عند حد، متل يوتيوب. */
const RESISTANCE = 0.5
const MAX_PULL = 130
/** فلّت بعد هالحد لتحدّث. */
const THRESHOLD = 72
/** وين بتوقف الدائرة وقت التحديث. */
const REST = 56
/** الدائرة بتضل هالقد على الأقل حتى التحديث السريع ما يرمش. */
const MIN_SPIN_MS = 600

const RADIUS = 9
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

/** اللمسة بلشت جوّا شي عنده سكرول لحاله ومو بأوله (قائمة طويلة مثلاً)؟ */
function insideScrolledChild(target: EventTarget | null) {
  for (let el = target as HTMLElement | null; el && el !== document.body; el = el.parentElement) {
    if (el.scrollTop > 0) return true
    if (el.dataset.noPullRefresh !== undefined) return true
  }
  return false
}

export default function PullToRefresh() {
  const t = useT()
  const queryClient = useQueryClient()
  const [pull, setPull] = useState(0)
  const [refreshing, setRefreshing] = useState(false)
  const [dragging, setDragging] = useState(false)
  const refreshingRef = useRef(false)

  useEffect(() => {
    let startX = 0
    let startY = 0
    // null: لسا ما عرفنا؛ true: هي سحبة تحديث؛ false: خلّي الصفحة تاخدها
    let pulling: boolean | null = null
    let distance = 0

    const onStart = (e: TouchEvent) => {
      pulling = null
      distance = 0
      if (refreshingRef.current || e.touches.length > 1 || anySheetOpen() || window.scrollY > 0 || insideScrolledChild(e.target)) {
        pulling = false
        return
      }
      startX = e.touches[0].clientX
      startY = e.touches[0].clientY
    }

    const onMove = (e: TouchEvent) => {
      if (pulling === false) return
      const dx = e.touches[0].clientX - startX
      const dy = e.touches[0].clientY - startY
      if (pulling === null) {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return
        // السحب عالجنب (بطاقات، تبويبات) ولفوق مو تحديث
        if (dy <= 0 || Math.abs(dx) > Math.abs(dy) || window.scrollY > 0) {
          pulling = false
          return
        }
        pulling = true
        setDragging(true)
      }
      if (e.cancelable) e.preventDefault()
      distance = Math.min(MAX_PULL, Math.max(0, dy * RESISTANCE))
      setPull(distance)
    }

    const onEnd = () => {
      if (!pulling) return
      pulling = null
      setDragging(false)
      if (distance < THRESHOLD) {
        setPull(0)
        return
      }
      refreshingRef.current = true
      setRefreshing(true)
      setPull(REST)
      const minSpin = new Promise((r) => setTimeout(r, MIN_SPIN_MS))
      Promise.allSettled([queryClient.refetchQueries({ type: 'active' }), minSpin]).then(() => {
        refreshingRef.current = false
        setRefreshing(false)
        setPull(0)
      })
    }

    document.addEventListener('touchstart', onStart, { passive: true })
    // مو passive: السحبة لازم توقف سحب المتصفح الأصلي
    document.addEventListener('touchmove', onMove, { passive: false })
    document.addEventListener('touchend', onEnd)
    document.addEventListener('touchcancel', onEnd)
    return () => {
      document.removeEventListener('touchstart', onStart)
      document.removeEventListener('touchmove', onMove)
      document.removeEventListener('touchend', onEnd)
      document.removeEventListener('touchcancel', onEnd)
    }
  }, [queryClient])

  const progress = Math.min(1, pull / THRESHOLD)
  const visible = pull > 0 || refreshing

  return (
    // تحت الهيدر (z-20) ومقصوصة، فالدائرة بتطلع من تحته بدل ما تمرق فوقه
    <div
      aria-hidden={!refreshing}
      role="status"
      aria-label={refreshing ? t('common.refreshing') : undefined}
      className="pointer-events-none fixed inset-x-0 top-[calc(env(safe-area-inset-top)+68px)] z-10 h-48 overflow-hidden"
    >
      <div
        className={cn('flex justify-center', !dragging && 'transition-transform duration-300 ease-out')}
        style={{ transform: `translateY(${pull - 44}px)` }}
      >
        <div
          className={cn(
            'grid size-10 place-items-center rounded-full bg-surface text-primary shadow-lg ring-1 ring-ink/5',
            !dragging && 'transition-[opacity,scale] duration-300',
          )}
          style={{
            opacity: visible ? Math.max(progress, refreshing ? 1 : 0.3) : 0,
            scale: refreshing ? 1 : 0.6 + progress * 0.4,
          }}
        >
          <svg
            viewBox="0 0 24 24"
            className={cn('size-6', refreshing && 'animate-spin')}
            // وقت السحب القوس بيلف مع الإصبع؛ وقت التحديث بيلف لحاله
            style={refreshing ? undefined : { rotate: `${pull * 3}deg` }}
          >
            <circle
              cx="12"
              cy="12"
              r={RADIUS}
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={CIRCUMFERENCE * (1 - (refreshing ? 0.75 : progress * 0.8))}
              className={cn(!refreshing && progress < 1 && 'opacity-60')}
            />
          </svg>
        </div>
      </div>
    </div>
  )
}
