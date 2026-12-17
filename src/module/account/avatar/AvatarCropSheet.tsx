import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { createPortal } from 'react-dom'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'

// Same crop as student's avatar-crop-dialog.tsx, in a Zedni bottom sheet:
// a square with a round guide; drag to move, the slider / pinch / wheel to zoom. Out comes a 512×512 JPEG.

/** On-screen crop square, CSS px (fits a 360px phone inside the sheet's padding) */
const VIEW = 280
const OUTPUT = 512
const MAX_ZOOM = 4

/** zoom, and the image's top-left inside the square (always <= 0, so the image covers it) */
type Crop = { zoom: number; x: number; y: number }

export default function AvatarCropSheet({
  file,
  onCancel,
  onConfirm,
  onUnreadable,
}: {
  file: File
  onCancel: () => void
  onConfirm: (blob: Blob) => void
  /** The phone gave a format the browser can't draw (some HEIC photos) */
  onUnreadable: () => void
}) {
  const t = useT()
  const [img, setImg] = useState<HTMLImageElement | null>(null)
  const [crop, setCrop] = useState<Crop>({ zoom: 1, x: 0, y: 0 })
  const pointers = useRef(new Map<number, { x: number; y: number }>())
  const pinch = useRef<{ dist: number; zoom: number } | null>(null)

  useEffect(() => {
    const url = URL.createObjectURL(file)
    const el = new Image()
    el.onload = () => {
      const s = VIEW / Math.min(el.naturalWidth, el.naturalHeight)
      setImg(el)
      setCrop({ zoom: 1, x: (VIEW - el.naturalWidth * s) / 2, y: (VIEW - el.naturalHeight * s) / 2 })
    }
    el.onerror = onUnreadable
    el.src = url
    return () => {
      // Detach first: revoking the URL makes this (cancelled) load fail, and that must not count as an unreadable file.
      // StrictMode runs this effect twice in dev, so without this every photo was refused at once.
      el.onload = el.onerror = null
      URL.revokeObjectURL(url)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [file])

  const baseScale = img ? VIEW / Math.min(img.naturalWidth, img.naturalHeight) : 1

  /** Keeps the image covering the square */
  const clamp = (c: Crop): Crop => {
    if (!img) return c
    const s = baseScale * c.zoom
    return { zoom: c.zoom, x: Math.min(0, Math.max(VIEW - img.naturalWidth * s, c.x)), y: Math.min(0, Math.max(VIEW - img.naturalHeight * s, c.y)) }
  }

  /** Zooms around the square's centre, so the framed face stays put */
  const zoomTo = (zoom: number) =>
    setCrop((c) => {
      const next = Math.min(MAX_ZOOM, Math.max(1, zoom))
      const k = next / c.zoom
      const mid = VIEW / 2
      return clamp({ zoom: next, x: mid - (mid - c.x) * k, y: mid - (mid - c.y) * k })
    })

  const move = (dx: number, dy: number) => setCrop((c) => clamp({ ...c, x: c.x + dx, y: c.y + dy }))

  const onPointerDown = (e: PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()]
      pinch.current = { dist: Math.hypot(a.x - b.x, a.y - b.y), zoom: crop.zoom }
    }
  }
  const onPointerMove = (e: PointerEvent) => {
    const prev = pointers.current.get(e.pointerId)
    if (!prev) return
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (pinch.current && pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()]
      zoomTo((pinch.current.zoom * Math.hypot(a.x - b.x, a.y - b.y)) / pinch.current.dist)
    } else if (pointers.current.size === 1) move(e.clientX - prev.x, e.clientY - prev.y)
  }
  const onPointerUp = (e: PointerEvent) => {
    pointers.current.delete(e.pointerId)
    if (pointers.current.size < 2) pinch.current = null
  }
  const onKeyDown = (e: KeyboardEvent) => {
    const step = e.shiftKey ? 20 : 5
    const keys: Record<string, () => void> = {
      ArrowLeft: () => move(step, 0),
      ArrowRight: () => move(-step, 0),
      ArrowUp: () => move(0, step),
      ArrowDown: () => move(0, -step),
      '+': () => zoomTo(crop.zoom + 0.1),
      '=': () => zoomTo(crop.zoom + 0.1),
      '-': () => zoomTo(crop.zoom - 0.1),
    }
    if (!keys[e.key]) return
    e.preventDefault()
    keys[e.key]()
  }

  const save = () => {
    if (!img) return
    const s = baseScale * crop.zoom
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = OUTPUT
    const ctx = canvas.getContext('2d')!
    ctx.imageSmoothingQuality = 'high'
    ctx.drawImage(img, -crop.x / s, -crop.y / s, VIEW / s, VIEW / s, 0, 0, OUTPUT, OUTPUT)
    canvas.toBlob((b) => b && onConfirm(b), 'image/jpeg', 0.88)
  }

  const s = baseScale * crop.zoom
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end sheet-wrap" role="dialog" aria-modal="true" aria-label={t('profile.avatar.cropTitle')}>
      <button type="button" aria-label={t('profile.logoutCancel')} onClick={onCancel} className="absolute inset-0 animate-[fade-in_0.2s_ease-out] sheet-backdrop" />
      <div className="relative w-full sheet-panel animate-[sheet-up_0.4s_cubic-bezier(0.2,0.9,0.3,1)] rounded-t-3xl bg-card px-5 pt-2.5 pb-[calc(env(safe-area-inset-bottom)+16px)] text-ink">
        <span className="mx-auto mb-4 block h-1.5 w-12 rounded-full bg-rule" />
        <h2 className="text-center text-lg font-black">{t('profile.avatar.cropTitle')}</h2>
        <p className="mt-1 text-center text-[13px] font-bold text-ink-3">{t('profile.avatar.cropHint')}</p>

        <div
          dir="ltr"
          tabIndex={0}
          role="application"
          aria-label={t('profile.avatar.cropTitle')}
          className="relative mx-auto mt-4 cursor-grab touch-none overflow-hidden rounded-2xl bg-ink/8 outline-none select-none focus-visible:ring-2 focus-visible:ring-primary active:cursor-grabbing"
          style={{ width: VIEW, height: VIEW }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onWheel={(e) => zoomTo(crop.zoom * (e.deltaY < 0 ? 1.08 : 1 / 1.08))}
          onKeyDown={onKeyDown}
        >
          {img ? (
            <img
              src={img.src}
              alt=""
              draggable={false}
              className="pointer-events-none absolute top-0 left-0 max-w-none origin-top-left"
              style={{ width: img.naturalWidth * s, height: img.naturalHeight * s, transform: `translate(${crop.x}px, ${crop.y}px)` }}
            />
          ) : (
            // Loading: the square itself, as a skeleton
            <span className="absolute inset-0 animate-pulse bg-ink/8" />
          )}
          {/* Darkens everything outside the circle the photo will show */}
          <div className="pointer-events-none absolute inset-0 rounded-full shadow-[0_0_0_999px_rgb(0_0_0/0.55)] ring-2 ring-white/80" />
        </div>

        <label dir="ltr" className="mx-auto mt-4 flex max-w-[280px] items-center gap-3">
          <IconRenderer name="image_outlined" width={14} height={14} className="shrink-0 text-ink-3" />
          <span className="sr-only">{t('profile.avatar.zoom')}</span>
          <input
            type="range"
            min={1}
            max={MAX_ZOOM}
            step={0.01}
            value={crop.zoom}
            onChange={(e) => zoomTo(Number(e.target.value))}
            className="h-1.5 flex-1 accent-primary"
            disabled={!img}
          />
          <IconRenderer name="image_outlined" width={20} height={20} className="shrink-0 text-ink-3" />
        </label>

        <div className="mt-5 grid grid-cols-2 gap-2.5">
          <button type="button" onClick={onCancel} className="h-12 rounded-2xl border border-rule bg-card text-[15px] font-black text-ink-2 active:scale-[0.98]">
            {t('profile.logoutCancel')}
          </button>
          <button type="button" disabled={!img} onClick={save} className="h-12 rounded-2xl bg-primary text-[15px] font-black text-primary-foreground disabled:opacity-60 active:scale-[0.98]">
            {t('profile.avatar.save')}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  )
}
