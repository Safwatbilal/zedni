import axios, { type AxiosInstance } from 'axios'
import { api } from '@/lib/api'
import type { ContentLesson, ContentManifest, ContentSubject } from './types'

/**
 * Content endpoints (contract: docs/backend-content.md).
 * Until the backend has them, VITE_CONTENT_MOCK (on unless set to `false`) reads the same JSON from
 * public/mock-api/content, written by `npx tsx scripts/export-content.ts`. Switching to the backend = set it to false.
 */
export const MOCK = import.meta.env.VITE_CONTENT_MOCK !== 'false'

const http: AxiosInstance = MOCK ? axios.create({ baseURL: `${window.location.origin}/mock-api/content` }) : api

const path = {
  manifest: (grade: string) => (MOCK ? '/manifest.json' : `/content/manifest/?grade=${grade}`),
  subject: (id: string) => (MOCK ? `/subjects/${id}.json` : `/content/subjects/${id}/`),
  lesson: (id: string) => (MOCK ? `/lessons/${id}.json` : `/content/lessons/${id}/`),
}

/** Short timeout: it runs on every launch and must never hold the student up. */
export const getManifest = (grade: string) => http.get<ContentManifest>(path.manifest(grade), { timeout: 8000 }).then((r) => r.data)

/** The whole subject. `onProgress` gets 0 … 1; `expected` (from the manifest) is used when the server sends no length. */
export const getSubject = (id: string, expected: number, onProgress: (p: number) => void, signal?: AbortSignal) =>
  http
    .get<ContentSubject>(path.subject(id), {
      signal,
      onDownloadProgress: (e) => onProgress(Math.min(0.99, e.loaded / (e.total || expected || 1))),
    })
    .then((r) => r.data)

export const getLesson = (id: string) => http.get<ContentLesson>(path.lesson(id)).then((r) => r.data)
