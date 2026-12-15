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
 */
export function useSpeech(langs: string[] = LANGS) {
  const [listening, setListening] = useState(false)
  const [error, setError] = useState<null | 'denied' | 'unavailable' | 'failed'>(null)
  const webRef = useRef<WebRecognition | null>(null)
  const handles = useRef<PluginListenerHandle[]>([])
  const poll = useRef<ReturnType<typeof setInterval> | null>(null)

  const cleanup = useCallback(() => {
    handles.current.forEach((h) => h.remove())
    handles.current = []
    if (poll.current) clearInterval(poll.current)
    poll.current = null
  }, [])

  const stop = useCallback(() => {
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
      if (NATIVE) {
        SpeechRecognition.stop().catch(() => {})
        cleanup()
      } else webRef.current?.abort()
    },
    [cleanup],
  )

  const startNative = useCallback(
    async (base: string, onText: (t: string) => void) => {
      const { available } = await SpeechRecognition.available().catch(() => ({ available: false }))
      if (!available) return setError('unavailable')
      let perm = await SpeechRecognition.checkPermissions()
      if (perm.speechRecognition !== 'granted') perm = await SpeechRecognition.requestPermissions()
      if (perm.speechRecognition !== 'granted') return setError('denied')
      cleanup()
      handles.current.push(await SpeechRecognition.addListener('partialResults', (d) => d.matches?.[0] && onText(join(base, d.matches[0]))))
      handles.current.push(
        await SpeechRecognition.addListener('listeningState', (d) => {
          if (d.status === 'stopped') setListening(false)
        }),
      )
      for (const language of langs) {
        try {
          await SpeechRecognition.start({ language, partialResults: true, popup: false, maxResults: 1 })
          setListening(true)
          // البلَغِن ما بيبعت «stopped» إذا صار خطأ: منسأله كل شوي
          poll.current = setInterval(async () => {
            const { listening: on } = await SpeechRecognition.isListening().catch(() => ({ listening: false }))
            if (!on) {
              setListening(false)
              cleanup()
            }
          }, 800)
          return
        } catch {
          // اللغة مو مدعومة: منجرّب اللي بعدها
        }
      }
      cleanup()
      setError('failed')
    },
    [cleanup],
  )

  const startWeb = useCallback((base: string, onText: (t: string) => void) => {
    // اللغة مو مدعومة: منجرّب اللي بعدها (ar-SY ← ar)
    const listen = (langIndex: number) => {
      const Ctor = webCtor()
      if (!Ctor) return setError('unavailable')
      const rec = new Ctor()
      webRef.current = rec
      rec.lang = langs[langIndex]
      rec.continuous = true
      rec.interimResults = true
      rec.onresult = (e) => {
        let text = ''
        for (let i = 0; i < e.results.length; i++) text += `${e.results[i][0].transcript} `
        onText(join(base, text))
      }
      rec.onerror = (e) => {
        if (e.error === 'language-not-supported' && langIndex + 1 < langs.length) {
          rec.onend = null
          listen(langIndex + 1)
          return
        }
        setError(e.error === 'not-allowed' ? 'denied' : e.error === 'no-speech' || e.error === 'aborted' ? null : 'failed')
      }
      rec.onend = () => setListening(false)
      rec.start()
      setListening(true)
    }
    listen(0)
  }, [])

  const start = useCallback(
    (base: string, onText: (t: string) => void) => {
      setError(null)
      if (NATIVE) startNative(base, onText).catch(() => setError('failed'))
      else startWeb(base, onText)
    },
    [startNative, startWeb],
  )

  return { listening, error, start, stop, supported: speechSupported }
}
