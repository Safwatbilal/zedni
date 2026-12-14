import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios'
import { Capacitor } from '@capacitor/core'
import { sessionReady, sessionSaved, useAuthStore } from '@/module/auth/store/auth-store'

/**
 * The one HTTP client for the API (same as student's lib/api.ts). Every `module/*\/api` file goes
 * through it: it attaches the access token, refreshes it once on a 401 and turns error responses
 * into `ApiError`s whose `message` is an i18n key. The URL comes from VITE_API_URL (.env); defaults to dev.
 */
export const API_URL = (import.meta.env.VITE_API_URL || 'https://api-dev.syreus.sy/api/v1/').replace(/\/$/, '')

export const api = axios.create({ baseURL: API_URL })

/** `message` is the i18n key from the response (`auth.errors.wrongCode`), `fields` maps camelCase fields to keys. */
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

/** Where the call comes from. Only the app sends it; a missing header means `web`. */
const CLIENT_PLATFORM = Capacitor.isNativePlatform() ? Capacitor.getPlatform() : null

api.interceptors.request.use(async (cfg) => {
  await sessionReady() // in the app the session loads from Keychain / Keystore, async
  const token = useAuthStore.getState().accessToken
  if (token) cfg.headers.Authorization = `Bearer ${token}`
  if (CLIENT_PLATFORM) cfg.headers['X-Client-Platform'] = CLIENT_PLATFORM
  return cfg
})

/** The refresh endpoint itself answered 401: the only case that ends the session. */
class SessionExpired extends Error {}

/** A 401 from these is about the credentials sent, not an expired access token: never refresh on it. */
const AUTH_ENDPOINT = /\/auth\/(start|register|otp\/[^/]+|token\/refresh|logout)\/?$/

/** Tabs share one saved session, so the refresh lock spans them too (Web Locks; the app has a single WebView). */
const withRefreshLock = async (fn: () => Promise<string>): Promise<string> =>
  typeof navigator !== 'undefined' && navigator.locks ? await navigator.locks.request('miras-token-refresh', fn) : fn()

// Concurrent 401s share one refresh call; refresh tokens rotate, so a second call would fail.
let refreshing: Promise<string> | null = null

/**
 * A fresh access token. `staleToken` is the one the failed request carried: if the saved
 * session already holds another (a parallel call or another tab refreshed), that one is used.
 * Throws `SessionExpired` (session cleared) or the network/server error (session kept).
 */
function refreshAccessToken(staleToken: string | null): Promise<string> {
  refreshing ??= withRefreshLock(async () => {
    // Web: another tab may have rotated the pair, read the saved one. The app has one WebView, its memory is current.
    if (!Capacitor.isNativePlatform()) await useAuthStore.persist.rehydrate()
    const { accessToken, refreshToken, setTokens, logout } = useAuthStore.getState()
    if (accessToken && accessToken !== staleToken) return accessToken
    if (!refreshToken) throw new SessionExpired()
    try {
      const headers = CLIENT_PLATFORM ? { 'X-Client-Platform': CLIENT_PLATFORM } : undefined
      const { data } = await axios.post<{ accessToken: string; refreshToken: string }>(`${API_URL}/auth/token/refresh/`, { refreshToken }, { headers })
      setTokens(data)
      await sessionSaved() // on disk before anyone uses it: an app killed now still has the live pair
      return data.accessToken
    } catch (e) {
      if (axios.isAxiosError(e) && e.response?.status === 401) {
        logout()
        throw new SessionExpired()
      }
      throw e // offline, 5xx, 429: keep the session, the student just retries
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

  // Refresh once and retry once. Any other 401 (or the retry's own 401) is passed on, never a logout.
  if (error.response?.status === 401 && original && !original._retry && !AUTH_ENDPOINT.test(original.url ?? '') && useAuthStore.getState().refreshToken) {
    original._retry = true
    const sent = String(original.headers.Authorization ?? '').replace(/^Bearer /, '') || null
    try {
      const token = await refreshAccessToken(sent)
      original.headers.Authorization = `Bearer ${token}`
      return await api(original) // its own failure is already an ApiError
    } catch (e) {
      if (e instanceof ApiError) throw e
      // Offline / 5xx / 429 on the refresh: report that instead of the 401, the session stays.
      if (!(e instanceof SessionExpired) && axios.isAxiosError(e)) error = e as typeof failure
    }
  }
  const status = error.response?.status ?? 0
  const body = error.response?.data
  const code =
    body?.code ?? (status === 0 ? 'errors.network' : status === 404 ? 'errors.notFound' : status === 429 ? 'errors.rateLimited' : 'errors.server')
  throw new ApiError(code, status, body?.fields ?? {}, body?.message ?? '')
})

/** Paginated list → its rows. */
export async function getList<T>(url: string, params?: Record<string, unknown>): Promise<T[]> {
  const { data } = await api.get<Paginated<T> | T[]>(url, { params })
  return Array.isArray(data) ? data : data.results
}

/** Binds a 400's `fields` to React Hook Form. Returns true when at least one field was set. */
export function applyFieldErrors(error: unknown, setError: (name: never, e: { message: string }) => void): boolean {
  if (!(error instanceof ApiError) || !Object.keys(error.fields).length) return false
  for (const [name, key] of Object.entries(error.fields)) setError(name as never, { message: key })
  return true
}
