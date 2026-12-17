import { useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { DockSlotContext, RevealSlotContext } from './rules-context'
import { IconRenderer } from '@/assets/icons/iconRenderer'
import { useT } from '@/lib/i18n'
import { onMicLevel, useSpeech } from '@/lib/speech'
import { cn } from '@/lib/utils'
import type { Voice } from './voice'

// الجواب بالكتابة أو بالصوت. زر التسجيل واحد ثابت تحت الشاشة (VoiceDock)، والسؤال بيضل قدّام الطالب
// وهو عم يحكي: الكلام بيطلع لايف بالشريط وبالخانة نفسها، والطالب بيعدّل النص قبل ما يبعت.

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

/**
 * الشريط تحت: زر الميك + actions (تحقّق، أظهر الشرح…). وقت التسجيل بيطلع فوقه لوح صغير
 * (عم يسمع + المؤقت + الكلام لايف + إيقاف) بلا ما يغطّي السؤال.
 * actions بتاخد stop: أي زر تاني بيوقف التسجيل قبل ما يشتغل.
 */
export function VoiceDock({ voice, actions }: { voice?: Voice; actions: (stop: () => void) => ReactNode }) {
  const t = useT()
  const { listening, paused, error, start, stop, supported } = useSpeech(voice?.lang)
  const [spoken, setSpoken] = useState('')
  const [note, setNote] = useState<string | undefined>()
  const [secs, setSecs] = useState(0)
  const endRef = useRef<(() => void) | undefined>(undefined)
  const on = !!voice && supported
  // بالورقة: زر الصوت أيقونة بالشريط الثابت تحت (مع «أظهر الحل»)
  const slot = useContext(RevealSlotContext)
  const docked = !!useContext(DockSlotContext)

  // المؤقت
  useEffect(() => {
    if (!listening) return
    const t0 = Date.now()
    const id = setInterval(() => setSecs(Math.floor((Date.now() - t0) / 1000)), 500)
    return () => clearInterval(id)
  }, [listening])

  // خلص التسجيل (بزر «إنهاء»؛ السكوت ما عاد يوقّفه) أو ما قدر يبلّش (ما في إذن…)
  const was = useRef(false)
  useEffect(() => {
    const ended = (was.current && !listening) || (!listening && !!error)
    was.current = listening
    if (!ended) return
    endRef.current?.()
    endRef.current = undefined
  }, [listening, error])

  const toggle = () => {
    if (!voice) return
    if (listening) return stop()
    const { apply, note } = voice.begin()
    endRef.current = voice.end
    setSpoken('')
    setNote(note)
    setSecs(0)
    start('', (s) => {
      setSpoken(s)
      apply(s)
    })
  }
  const stopFirst = () => {
    if (listening) stop()
  }

  // بالشريط الثابت تحت: متل الواتس، وقت التسجيل بيصير مكان «إرسال» شريط صغير (نقطة حمرا + الوقت)، والمايك بيوقّفو
  if (docked)
    return (
      <div className="flex items-center gap-3">
        {on &&
          slot &&
          createPortal(
            <button
              type="button"
              onClick={toggle}
              aria-label={t(listening ? 'answer.micStop' : 'answer.mic')}
              aria-pressed={listening}
              className={cn(
                'relative grid size-10 place-items-center rounded-full border',
                listening ? 'border-primary bg-primary text-primary-foreground' : 'border-rule bg-surface text-ink-2 active:bg-sheet-card',
              )}
            >
              {listening && <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-primary/30" />}
              <IconRenderer name={listening ? 'mic_filled' : 'mic_outlined'} width={18} height={18} />
            </button>,
            slot,
          )}
        {on && listening ? (
          // Recording: the timer, then a clear "finish" button. Silence no longer ends it, only this button does
          <span role="status" aria-label={t('answer.listening')} className="flex h-10 items-center gap-2 rounded-full bg-bad-soft ps-3.5 pe-1">
            {/* Grey while the recognizer restarts (older phones): the student waits a moment */}
            <span aria-hidden className={cn('size-2.5 rounded-full', paused ? 'bg-ink-3' : 'animate-pulse bg-bad')} />
            <span className="text-[15px] font-black text-bad tabular-nums" dir="ltr">
              {clock(secs)}
            </span>
            <button
              type="button"
              onClick={stop}
              className="ms-1 flex h-8 items-center gap-1 rounded-full bg-bad px-3.5 text-[14px] font-black text-white active:scale-95"
            >
              <span aria-hidden className="size-2.5 rounded-[3px] bg-white" />
              {t('answer.finish')}
            </button>
          </span>
        ) : (
          actions(stopFirst)
        )}
        {on && !listening && error && (
          <p role="alert" className="max-w-40 text-[12px] leading-snug font-bold text-bad">
            {t(`answer.${error}`)}
          </p>
        )}
      </div>
    )

  return (
    <div className="px-5 pt-1 pb-[calc(env(safe-area-inset-bottom)+12px)]">
      {on && listening && (
        <div role="status" className="mb-2 animate-[pop_0.2s_ease-out] rounded-2xl bg-soft p-3 ring-1 ring-soft-edge">
          <div className="flex items-center gap-2">
            <span aria-hidden className="relative flex size-2.5">
              {!paused && <span className="absolute inset-0 animate-ping rounded-full bg-primary/60" />}
              <span className={cn('relative size-2.5 rounded-full', paused ? 'bg-ink-3' : 'bg-primary')} />
            </span>
            <p className="text-[13px] font-black text-primary">{t('answer.listening')}</p>
            <span className="text-[13px] font-bold text-ink-3 tabular-nums" dir="ltr">
              {clock(secs)}
            </span>
            <button
              type="button"
              onClick={stop}
              className="ms-auto flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-[14px] font-black text-primary-foreground active:scale-95"
            >
              <span aria-hidden className="size-2.5 rounded-[3px] bg-white" />
              {t('answer.finish')}
            </button>
          </div>
          <p className={cn('mt-1.5 line-clamp-3 text-[15px] leading-[1.7] font-bold', !spoken && 'text-ink-3')}>{spoken || note}</p>
          <p className="mt-1 text-[12px] font-bold text-ink-3">{t('answer.keepTalking')}</p>
        </div>
      )}
      {on && !listening && error && (
        <p role="alert" className="mb-2 rounded-2xl bg-bad-soft px-3 py-2 text-center text-[13px] leading-snug font-bold text-bad">
          {t(`answer.${error}`)}
        </p>
      )}
      <div className="flex gap-2">
        {on && (
          <button
            type="button"
            onClick={toggle}
            aria-label={t(listening ? 'answer.micStop' : 'answer.mic')}
            aria-pressed={listening}
            className={cn(
              'relative grid size-12 shrink-0 place-items-center rounded-full transition-transform active:scale-95',
              listening ? 'bg-primary text-primary-foreground' : 'bg-soft ring-1 ring-soft-edge text-primary',
            )}
          >
            {listening && <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-primary/30" />}
            <IconRenderer name={listening ? 'mic_filled' : 'mic_outlined'} width={24} height={24} />
          </button>
        )}
        {actions(stopFirst)}
      </div>
    </div>
  )
}

/** مربع جواب طويل (تسميع/علّل): كتابة، والصوت من زر الشريط تحت. active = الصوت عم ينكتب هون */
export function AnswerBox({
  value,
  onChange,
  onFocus,
  active,
  placeholder,
  disabled,
  rows = 3,
}: {
  value: string
  onChange: (v: string) => void
  onFocus?: () => void
  active?: boolean
  placeholder?: string
  disabled?: boolean
  rows?: number
}) {
  const t = useT()
  const box = useRef<HTMLDivElement>(null)
  const area = useRef<HTMLTextAreaElement>(null)

  // While the voice writes here: the newest words stay in view by scrolling inside the box. The page itself never
  // moves, so the question above stays where it is.
  useEffect(() => {
    if (active && area.current) area.current.scrollTop = area.current.scrollHeight
  }, [value, active])

  // The glow around the box follows the voice (a CSS variable, so no re-render on every level)
  useEffect(() => {
    const el = box.current
    if (!active || !el) return
    const off = onMicLevel((l) => el.style.setProperty('--lvl', l.toFixed(2)))
    return () => {
      off()
      el.style.setProperty('--lvl', '0')
    }
  }, [active])

  return (
    <div
      ref={box}
      className={cn(
        'rounded-2xl border bg-surface p-2 transition-[box-shadow,border-color,background-color] duration-150 ease-out focus-within:border-primary',
        active ? 'border-primary/40 bg-soft/40 shadow-[0_0_0_calc(1px+var(--lvl,0)*5px)_color-mix(in_oklab,var(--color-primary)_35%,transparent),0_0_calc(6px+var(--lvl,0)*26px)_calc(var(--lvl,0)*8px)_color-mix(in_oklab,var(--color-primary)_22%,transparent)]' : 'border-ink/15',
      )}
    >
      <textarea
        ref={area}
        /* empty: page direction (an empty dir=auto falls to LTR and put the placeholder on the left) */
        dir={value ? 'auto' : undefined}
        value={value}
        disabled={disabled}
        rows={rows}
        onFocus={onFocus}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder ?? t('answer.placeholder')}
        className={cn(
          // One fixed size, recording or not: it never grows or shrinks. The long answer box (rows 3) is big;
          // smaller boxes (rows given) keep their rows. Long text scrolls inside.
          'w-full resize-none overflow-y-auto bg-transparent px-1.5 py-1 text-[18px] leading-[1.8] font-bold outline-none placeholder:font-normal placeholder:text-ink-3/70',
          // Two empty lines (2 × 1.8em) under the last line: auto-scroll leaves that space, so words never sit on the edge
          rows === 3 && 'h-[45dvh] min-h-60 pb-[3.6em]',
        )}
      />
    </div>
  )
}
