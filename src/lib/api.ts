import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios'
import { Capacitor } from '@capacitor/core'
import { sessionReady, sessionSaved, useAuthStore } from '@/module/auth/store/auth-store'

/**
 * HTTP client واحد لكل الـ API (نفس lib/api.ts تبع student). كل ملف `module/*\/api` بيمرق منه:
 * بيضيف التوكن، بيجدّده مرة وحدة على 401، وبيحوّل أي خطأ لـ `ApiError` الـ `message` تبعه مفتاح ترجمة.
 * العنوان من VITE_API_URL (.env)؛ الافتراضي سيرفر dev.
 */
export const API_URL = (import.meta.env.VITE_API_URL || 'https://api-dev.syreus.sy/api/v1/').replace(/\/$/, '')

export const api = axios.create({ baseURL: API_URL })

/** `message` = مفتاح الترجمة من الرد (`auth.errors.invalidCredentials`)، و`fields` = حقل → مفتاح. */
export class ApiError extends Error {
  code: string
  status: number
  fields: Record<string, string>
  detail: string

  constructor(code: string, status: number, fields: Record<string, string> = {}, detail = '') {
    super(code)
    this.name = 'ApiError'
    this.code = code
    this.status = status
    this.fields = fields
    this.detail = detail
  }
}

export interface Paginated<T> {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}

/** من وين الطلب (التطبيق بس بيبعتها؛ المتصفح ما بيبعت شي = web). */
const CLIENT_PLATFORM = Capacitor.isNativePlatform() ? Capacitor.getPlatform() : null

api.interceptors.request.use(async (cfg) => {
  await sessionReady() // بالتطبيق الجلسة بتنقرا من Keystore / Keychain بشكل async
  const token = useAuthStore.getState().accessToken
  if (token) cfg.headers.Authorization = `Bearer ${token}`
  if (CLIENT_PLATFORM) cfg.headers['X-Client-Platform'] = CLIENT_PLATFORM
  return cfg
})

/** endpoint التجديد نفسه رجّع 401: الحالة الوحيدة اللي بتنهي الجلسة. */
class SessionExpired extends Error {}

/** 401 من هدول معناها البيانات المبعوتة غلط، مو توكن منتهي: ما منجدّد عليها. */
const AUTH_ENDPOINT = /\/auth\/(login|register|otp\/[^/]+|token\/refresh|logout)\/?$/

/** التابات بتتشارك جلسة وحدة، فقفل التجديد بيشملها كلها (Web Locks). */
const withRefreshLock = async (fn: () => Promise<string>): Promise<string> =>
  typeof navigator !== 'undefined' && navigator.locks ? await navigator.locks.request('miras-token-refresh', fn) : fn()

// كذا 401 بنفس الوقت بيتشاركوا طلب تجديد واحد؛ الـ refresh token بيتبدّل، فطلب تاني رح يفشل.
let refreshing: Promise<string> | null = null

function refreshAccessToken(staleToken: string | null): Promise<string> {
  refreshing ??= withRefreshLock(async () => {
    // web: ممكن تاب تاني جدّد، منقرا المحفوظ
    if (!Capacitor.isNativePlatform()) await useAuthStore.persist.rehydrate()
    const { accessToken, refreshToken, setTokens, logout } = useAuthStore.getState()
    if (accessToken && accessToken !== staleToken) return accessToken
    if (!refreshToken) throw new SessionExpired()
    try {
      const headers = CLIENT_PLATFORM ? { 'X-Client-Platform': CLIENT_PLATFORM } : undefined
      const { data } = await axios.post<{ accessToken: string; refreshToken: string }>(`${API_URL}/auth/token/refresh/`, { refreshToken }, { headers })
      setTokens(data)
      await sessionSaved()
      return data.accessToken
    } catch (e) {
      if (axios.isAxiosError(e) && e.response?.status === 401) {
        logout()
        throw new SessionExpired()
      }
      throw e // offline، 5xx، 429: الجلسة بتضل
    }
  }).finally(() => {
    refreshing = null
  })
  return refreshing
}

type RetryConfig = InternalAxiosRequestConfig & { _retry?: boolean }

api.interceptors.response.use(undefined, async (failure: AxiosError<{ code?: string; message?: string; fields?: Record<string, string> }>) => {
  let error = failure
  const original = error.config as RetryConfig | undefined

  // تجديد مرة وحدة وإعادة مرة وحدة. أي 401 تاني بيمرق، بلا تسجيل خروج.
  if (error.response?.status === 401 && original && !original._retry && !AUTH_ENDPOINT.test(original.url ?? '') && useAuthStore.getState().refreshToken) {
    original._retry = true
    const sent = String(original.headers.Authorization ?? '').replace(/^Bearer /, '') || null
    try {
      const token = await refreshAccessToken(sent)
      original.headers.Authorization = `Bearer ${token}`
      return await api(original)
    } catch (e) {
      if (e instanceof ApiError) throw e
      if (!(e instanceof SessionExpired) && axios.isAxiosError(e)) error = e as typeof failure
    }
  }
  const status = error.response?.status ?? 0
  const body = error.response?.data
  const code =
    body?.code ?? (status === 0 ? 'errors.network' : status === 404 ? 'errors.notFound' : status === 429 ? 'errors.rateLimited' : 'errors.server')
  throw new ApiError(code, status, body?.fields ?? {}, body?.message ?? '')
})

/** List مقسّمة صفحات → الصفوف. */
export async function getList<T>(url: string, params?: Record<string, unknown>): Promise<T[]> {
  const { data } = await api.get<Paginated<T> | T[]>(url, { params })
  return Array.isArray(data) ? data : data.results
}

/** بيربط `fields` تبع 400 بـ React Hook Form. بيرجّع true إذا انحط خطأ على حقل واحد عالأقل. */
export function applyFieldErrors(error: unknown, setError: (name: never, e: { message: string }) => void): boolean {
  if (!(error instanceof ApiError) || !Object.keys(error.fields).length) return false
  for (const [name, key] of Object.entries(error.fields)) setError(name as never, { message: key })
  return true
}
