import { useCallback, useEffect, useRef, useState } from 'react'
import { Capacitor, type PluginListenerHandle } from '@capacitor/core'
import { SpeechRecognition } from '@capacitor-community/speech-recognition'

// التسميع بالصوت: بالتطبيق (أندرويد) بالبلَغِن، وبالمتصفح (وقت التطوير) بـ Web Speech API.
// اللغة ar-SY (أو اللي بيمرقها السؤال، متل en-US للإنكليزي)، ولو الجهاز ما بيدعمها منرجع لـ ar. النص الجزئي بيطلع لايف، وبيتضاف لآخر النص الموجود
// (الطالب بيقدر يسكت ويرجع يكبس الميك ويكمّل، وبيقدر يعدّل النص قبل ما يبعت).

const NATIVE = Capacitor.isNativePlatform()
const LANGS = ['ar-SY', 'ar']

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

const join = (a: string, b: string) => [a.trim(), b.trim()].filter(Boolean).join(' ')

/**
 * ميك واحد: start(base, onText) بيبلّش يسمع، وكل نتيجة (جزئية أو نهائية) بتوصل كـ base + الكلام.
 * listening = عم يسمع هلق. error = 'denied' (ما في إذن) أو 'unavailable' أو 'failed'.
 *
 * Keeps listening until stop() (the "finish" button): Android's recognizer ends a session by itself after a
 * short silence, so when it ends without the user asking we start a new one, carrying the text heard so far
 * as its base. listening stays true across those restarts (2026-12-16).
 */
export function useSpeech(langs: string[] = LANGS) {
  const [listening, setListening] = useState(false)
  const [error, setError] = useState<null | 'denied' | 'unavailable' | 'failed'>(null)
  const webRef = useRef<WebRecognition | null>(null)
  const handles = useRef<PluginListenerHandle[]>([])
  const poll = useRef<ReturnType<typeof setInterval> | null>(null)
  /** The user wants to keep talking: true from start() until stop() */
  const wanted = useRef(false)
  /** Everything heard so far in this recording (base + every finished session) */
  const text = useRef('')
  const onTextRef = useRef<(t: string) => void>(() => {})
  /** The language that worked, so restarts don't try the others again */
  const lang = useRef<string | null>(null)
  /** Restarts in a row that heard nothing: past a few, the mic is likely broken and we give up */
  const empty = useRef(0)
  const restarting = useRef(false)

  const cleanup = useCallback(() => {
    handles.current.forEach((h) => h.remove())
    handles.current = []
    if (poll.current) clearInterval(poll.current)
    poll.current = null
  }, [])

  const finish = useCallback(
    (err: null | 'failed' = null) => {
      wanted.current = false
      cleanup()
      setListening(false)
      if (err) setError(err)
    },
    [cleanup],
  )

  const stop = useCallback(() => {
    wanted.current = false
    setListening(false)
    if (NATIVE) {
      SpeechRecognition.stop().catch(() => {})
      cleanup()
    } else {
      webRef.current?.stop()
    }
  }, [cleanup])

  // الشاشة سكّرت وهو عم يسمع
  useEffect(
    () => () => {
      wanted.current = false
      if (NATIVE) {
        SpeechRecognition.stop().catch(() => {})
        cleanup()
      } else webRef.current?.abort()
    },
    [cleanup],
  )

  /** One native session; resolves true if the recognizer started */
  const sessionNative = useCallback(async (): Promise<boolean> => {
    cleanup()
    const base = text.current
    let heard = ''
    handles.current.push(
      await SpeechRecognition.addListener('partialResults', (d) => {
        const m = d.matches?.[0]
        if (!m) return
        heard = m
        onTextRef.current(join(base, m))
      }),
    )
    // The session ended (silence, error or stop): keep what it heard, then go on if the user didn't stop
    let ended = false
    const onEnd = () => {
      if (ended) return
      ended = true
      cleanup()
      text.current = join(base, heard)
      if (!wanted.current) return setListening(false)
      empty.current = heard ? 0 : empty.current + 1
      if (empty.current > 20) return finish('failed')
      if (restarting.current) return
      restarting.current = true
      setTimeout(() => {
        restarting.current = false
        if (wanted.current) sessionNative().then((ok) => ok || finish('failed'))
      }, 250)
    }
    handles.current.push(await SpeechRecognition.addListener('listeningState', (d) => d.status === 'stopped' && onEnd()))
    const tryLangs = lang.current ? [lang.current] : langs
    for (const language of tryLangs) {
      try {
        await SpeechRecognition.start({ language, partialResults: true, popup: false, maxResults: 1 })
        lang.current = language
        // البلَغِن ما بيبعت «stopped» إذا صار خطأ (متل «ما سمعت شي»): منسأله كل شوي
        poll.current = setInterval(async () => {
          const { listening: on } = await SpeechRecognition.isListening().catch(() => ({ listening: false }))
          if (!on) onEnd()
        }, 800)
        return true
      } catch {
        // اللغة مو مدعومة (أو ما سمع شي وطلع خطأ فوراً): منجرّب اللي بعدها
      }
    }
    // A restart that failed at once (e.g. "no match"): count it as an empty session and try again
    if (lang.current && wanted.current) {
      onEnd()
      return true
    }
    cleanup()
    return false
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cleanup, finish, langs])

  const startNative = useCallback(async () => {
    const { available } = await SpeechRecognition.available().catch(() => ({ available: false }))
    if (!available) return setError('unavailable')
    let perm = await SpeechRecognition.checkPermissions()
    if (perm.speechRecognition !== 'granted') perm = await SpeechRecognition.requestPermissions()
    if (perm.speechRecognition !== 'granted') return setError('denied')
    wanted.current = true
    setListening(true)
    if (!(await sessionNative())) finish('failed')
  }, [sessionNative, finish])

  const startWeb = useCallback(() => {
    wanted.current = true
    // اللغة مو مدعومة: منجرّب اللي بعدها (ar-SY ← ar)
    const listen = (langIndex: number) => {
      const Ctor = webCtor()
      if (!Ctor) {
        finish()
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
      // Chrome ends a session after a while too: same as native, go on until the user stops
      rec.onend = () => {
        text.current = join(base, heard)
        if (wanted.current) listen(langIndex)
        else setListening(false)
      }
      rec.start()
    }
    setListening(true)
    listen(0)
  }, [langs, finish])

  const start = useCallback(
    (base: string, onText: (t: string) => void) => {
      setError(null)
      text.current = base
      onTextRef.current = onText
      empty.current = 0
      if (NATIVE) startNative().catch(() => finish('failed'))
      else startWeb()
    },
    [startNative, startWeb, finish],
  )

  return { listening, error, start, stop, supported: speechSupported }
}
