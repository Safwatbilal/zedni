import { api } from '@/lib/api'
import type { ContentLesson, ContentManifest, ContentSubject } from './types'

/**
 * Content endpoints on the backend (docs/backend-content-progress-plan.md §4). Every request needs the student's token
 * (the shared `api` client adds it). A subject id is unique only inside its grade, so the subject request takes `grade`.
 */

/** Short timeout: it runs on every launch and must never hold the student up. */
export const getManifest = (grade: string) => api.get<ContentManifest>('/content/manifest/', { params: { grade }, timeout: 8000 }).then((r) => r.data)

/** The whole subject. `onProgress` gets 0 … 1; `expected` (from the manifest) is used when the server sends no length. */
export const getSubject = (id: string, grade: string, expected: number, onProgress: (p: number) => void, signal?: AbortSignal) =>
  api
    .get<ContentSubject>(`/content/subjects/${id}/`, {
      params: { grade },
      signal,
      onDownloadProgress: (e) => onProgress(Math.min(0.99, e.loaded / (e.total || expected || 1))),
    })
    .then((r) => r.data)

export const getLesson = (id: string) => api.get<ContentLesson>(`/content/lessons/${id}/`).then((r) => r.data)
