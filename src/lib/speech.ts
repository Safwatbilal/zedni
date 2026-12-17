import { useCallback, useEffect, useRef, useState } from 'react'
import { Capacitor, registerPlugin, type PluginListenerHandle } from '@capacitor/core'

// التسميع بالصوت: بالتطبيق (أندرويد) ببلَغِننا ZedniSpeech، وبالمتصفح (وقت التطوير) بـ Web Speech API.
// اللغة ar-SY (أو اللي بيمرقها السؤال، متل en-US للإنكليزي)، ولو الجهاز ما بيدعمها منرجع لـ ar. النص الجزئي بيطلع لايف، وبيتضاف لآخر النص الموجود
// (الطالب بيقدر يسكت ويرجع يكبس الميك ويكمّل، وبيقدر يعدّل النص قبل ما يبعت).

const NATIVE = Capacitor.isNativePlatform()
const LANGS = ['ar-SY', 'ar']

/**
 * Our Android plugin (android/app/src/main/java/sy/zedni/student/speech). It keeps listening until stop(): one
 * segmented session on Android 13+, instant restarts that keep every word on older phones. "text" always carries
 * everything heard in this recording.
 */
type NativeSpeech = {
  available: () => Promise<{ available: boolean; segmented: boolean }>
  start: (o: { languages: string[] }) => Promise<void>
  stop: () => Promise<void>
  addListener(e: 'text', cb: (d: { text: string }) => void): Promise<PluginListenerHandle>
  addListener(e: 'level', cb: (d: { level: number }) => void): Promise<PluginListenerHandle>
  addListener(
    e: 'state',
    cb: (d: { state: 'listening' | 'restarting' | 'stopped'; error?: 'denied' | 'language' | 'network' | 'failed' }) => void,
  ): Promise<PluginListenerHandle>
}
const ZedniSpeech = registerPlugin<NativeSpeech>('ZedniSpeech')

type WebRecognition = {
  lang: string
  continuous: boolean
  interimResults: boolean
  start: () => void
  stop: () => void
  abort: () => void
  onresult: ((e: { resultIndex: number; results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null
  onerror: ((e: { error: string }) => void) | null
  onend: (() => void) | null
}
type WebRecognitionCtor = new () => WebRecognition

const webCtor = (): WebRecognitionCtor | undefined => {
  if (typeof window === 'undefined') return undefined
  const w = window as unknown as { SpeechRecognition?: WebRecognitionCtor; webkitSpeechRecognition?: WebRecognitionCtor }
  return w.SpeechRecognition ?? w.webkitSpeechRecognition
}

/** الصوت متاح بهالجهاز؟ (بالتطبيق منفحص عند أول ضغطة) */
export const speechSupported = NATIVE || !!webCtor()

/**
 * Voice loudness 0..1 while the mic is on, for the glow around the answer box. Native sends real loudness; new text
 * also gives a small bump (the web has no loudness, and some recognizers send none). Falls back to 0 when quiet.
 */
const levelSubs = new Set<(l: number) => void>()
let levelTimer: ReturnType<typeof setTimeout> | undefined
const setLevel = (l: number) => {
  levelSubs.forEach((f) => f(l))
  clearTimeout(levelTimer)
  if (l > 0) levelTimer = setTimeout(() => setLevel(0), 300)
}
export const onMicLevel = (f: (l: number) => void) => {
  levelSubs.add(f)
  return () => {
    levelSubs.delete(f)
  }
}

const join = (a: string, b: string) => [a.trim(), b.trim()].filter(Boolean).join(' ')

type SpeechError = 'denied' | 'unavailable' | 'failed'

/**
 * ميك واحد: start(base, onText) بيبلّش يسمع، وكل نتيجة (جزئية أو نهائية) بتوصل كـ base + الكلام.
 * listening = عم يسمع هلق. paused = المعرّف عم يرجع يشتغل (لحظة، الطالب يستنى). error = 'denied' / 'unavailable' / 'failed'.
 *
 * Keeps listening until stop() (the «إنهاء» button). After stop() the recognizer may still hand over its last words:
 * they still reach onText, so tapping «إنهاء» mid-sentence loses nothing.
 */
export function useSpeech(langs: string[] = LANGS) {
  const [listening, setListening] = useState(false)
  const [paused, setPaused] = useState(false)
  const [error, setError] = useState<null | SpeechError>(null)
  const webRef = useRef<WebRecognition | null>(null)
  const handles = useRef<PluginListenerHandle[]>([])
  /** The user wants to keep talking: true from start() until stop() */
  const wanted = useRef(false)
  /** Everything heard so far in this recording (web: base + every finished session) */
  const text = useRef('')
  const onTextRef = useRef<(t: string) => void>(() => {})

  const cleanup = useCallback(() => {
    handles.current.forEach((h) => h.remove())
    handles.current = []
  }, [])

  const stop = useCallback(() => {
    wanted.current = false
    setListening(false)
    setPaused(false)
    // Native: the listeners stay until the plugin says "stopped", so the last words still arrive
    if (NATIVE) ZedniSpeech.stop().catch(() => {})
    else webRef.current?.stop()
  }, [])

  // الشاشة سكّرت وهو عم يسمع
  useEffect(
    () => () => {
      wanted.current = false
      if (NATIVE) {
        ZedniSpeech.stop().catch(() => {})
        cleanup()
      } else webRef.current?.abort()
    },
    [cleanup],
  )

  const startNative = useCallback(
    async (base: string) => {
      const { available } = await ZedniSpeech.available().catch(() => ({ available: false }))
      if (!available) return setError('unavailable')
      cleanup()
      handles.current.push(
        await ZedniSpeech.addListener('text', (d) => {
          setLevel(0.5)
          onTextRef.current(join(base, d.text))
        }),
      )
      handles.current.push(await ZedniSpeech.addListener('level', (d) => setLevel(d.level)))
      handles.current.push(
        await ZedniSpeech.addListener('state', (d) => {
          if (d.state === 'restarting') return setPaused(true)
          if (d.state === 'listening') return setPaused(false)
          // stopped: by «إنهاء» or because it could not go on
          cleanup()
          setLevel(0)
          wanted.current = false
          setListening(false)
          setPaused(false)
          if (d.error === 'denied') setError('denied')
          else if (d.error === 'language') setError('unavailable')
          else if (d.error) setError('failed')
        }),
      )
      wanted.current = true
      setListening(true)
      try {
        await ZedniSpeech.start({ languages: langs })
      } catch (e) {
        cleanup()
        wanted.current = false
        setListening(false)
        const code = (e as { code?: string }).code
        setError(code === 'denied' ? 'denied' : code === 'unavailable' ? 'unavailable' : 'failed')
      }
    },
    [cleanup, langs],
  )

  const startWeb = useCallback(() => {
    wanted.current = true
    // اللغة مو مدعومة: منجرّب اللي بعدها (ar-SY ← ar)
    const listen = (langIndex: number) => {
      const Ctor = webCtor()
      if (!Ctor) {
        wanted.current = false
        setListening(false)
        return setError('unavailable')
      }
      const rec = new Ctor()
      webRef.current = rec
      const base = text.current
      let heard = ''
      rec.lang = langs[langIndex]
      rec.continuous = true
      rec.interimResults = true
      rec.onresult = (e) => {
        let t = ''
        for (let i = 0; i < e.results.length; i++) t += `${e.results[i][0].transcript} `
        heard = t
        setLevel(0.6)
        onTextRef.current(join(base, t))
      }
      rec.onerror = (e) => {
        if (e.error === 'language-not-supported' && langIndex + 1 < langs.length) {
          rec.onend = null
          listen(langIndex + 1)
          return
        }
        if (e.error === 'no-speech' || e.error === 'aborted') return
        wanted.current = false
        setError(e.error === 'not-allowed' ? 'denied' : 'failed')
      }
      // Chrome ends a session after a while too: go on until the user stops
      rec.onend = () => {
        text.current = join(base, heard)
        if (wanted.current) listen(langIndex)
        else setListening(false)
      }
      rec.start()
    }
    setListening(true)
    listen(0)
  }, [langs])

  const start = useCallback(
    (base: string, onText: (t: string) => void) => {
      setError(null)
      setPaused(false)
      text.current = base
      onTextRef.current = onText
      if (NATIVE) startNative(base).catch(() => setError('failed'))
      else startWeb()
    },
    [startNative, startWeb],
  )

  return { listening, paused, error, start, stop, supported: speechSupported }
}
