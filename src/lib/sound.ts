/**
 * أصوات الإجابة، نفس lib/sound.ts تبع student (مولّدة بالـ Web Audio، بلا ملفات صوت):
 * success = نغمتين طالعين (create تبع student) · error = نغمتين نازلين واطيين.
 */
export type SoundName = 'success' | 'error'

let ctx: AudioContext | null = null

function getContext() {
  if (typeof window === 'undefined') return null
  const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!Ctor) return null
  ctx ??= new Ctor()
  // المتصفح بيبلّش الصوت موقّف لحد أول كبسة؛ أصواتنا دايماً بعد كبسة
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

function tone(ac: AudioContext, freq: number, start: number, duration: number, type: OscillatorType, volume: number) {
  const osc = ac.createOscillator()
  const gain = ac.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, start)
  gain.gain.setValueAtTime(0.0001, start)
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.015)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)
  osc.connect(gain).connect(ac.destination)
  osc.start(start)
  osc.stop(start + duration + 0.02)
}

const SOUNDS: Record<SoundName, (ac: AudioContext, t: number) => void> = {
  success: (ac, t) => {
    tone(ac, 659.25, t, 0.18, 'sine', 0.12) // E5
    tone(ac, 987.77, t + 0.09, 0.32, 'sine', 0.1) // B5
  },
  error: (ac, t) => {
    tone(ac, 330, t, 0.16, 'triangle', 0.14) // E4
    tone(ac, 246.94, t + 0.11, 0.26, 'triangle', 0.14) // B3
  },
}

export function playSound(name: SoundName) {
  try {
    const ac = getContext()
    if (!ac) return
    SOUNDS[name](ac, ac.currentTime + 0.01)
  } catch {
    // الصوت زينة؛ ما لازم يوقّف شي
  }
}
