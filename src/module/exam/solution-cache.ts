import { useEffect, useState } from 'react'
import { Capacitor, CapacitorHttp } from '@capacitor/core'

// The solution pages kept on the phone, so the solution opens offline too (the page list itself comes with the
// subjects answer, which is saved on the phone). One Cache Storage per subject, keyed by the page URL: a URL never
// changes, and a replaced page gets a new one, so pages that leave the list are deleted from it.
// In the app the download is a native request (CapacitorHttp), so it needs no CORS from the media server.

const cacheName = (subject: string) => `zedni-solution-${subject}`
const hasCaches = () => typeof caches !== 'undefined'

async function download(url: string): Promise<Blob | null> {
  if (Capacitor.isNativePlatform()) {
    const r = await CapacitorHttp.get({ url, responseType: 'blob' })
    if (r.status !== 200 || typeof r.data !== 'string') return null
    // A blob answer comes as base64
    const bin = atob(r.data)
    const bytes = new Uint8Array(bin.length)
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i)
    const type = (r.headers['Content-Type'] ?? r.headers['content-type'] ?? 'image/webp') as string
    return new Blob([bytes], { type })
  }
  const r = await fetch(url)
  return r.ok ? r.blob() : null
}

/** Keep exactly these pages of the subject on the phone: download the missing ones, delete the others */
export async function keepSolution(subject: string, urls: string[]) {
  if (!hasCaches()) return
  try {
    const cache = await caches.open(cacheName(subject))
    const want = new Set(urls)
    for (const req of await cache.keys()) if (!want.has(req.url)) await cache.delete(req)
    for (const url of urls) {
      if (await cache.match(url)) continue
      const blob = await download(url).catch(() => null)
      if (blob) await cache.put(url, new Response(blob, { headers: { 'Content-Type': blob.type } }))
    }
  } catch {
    // no storage: the pages just load from the network
  }
}

/** The subject has no published solution (any more, e.g. unpublished by mistake): drop its pages */
export async function dropSolution(subject: string) {
  if (hasCaches()) await caches.delete(cacheName(subject)).catch(() => false)
}

/** The page from the phone if it is kept there, else from the network */
export function usePageSrc(subject: string, url: string) {
  const [src, setSrc] = useState<{ for: string; src: string } | null>(null)
  useEffect(() => {
    if (!hasCaches()) return
    let objectUrl: string | undefined
    let live = true
    void caches
      .open(cacheName(subject))
      .then((c) => c.match(url))
      .then((m) => m?.blob())
      .then((b) => {
        if (!b || !live) return
        objectUrl = URL.createObjectURL(b)
        setSrc({ for: url, src: objectUrl })
      })
      .catch(() => undefined)
    return () => {
      live = false
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [subject, url])
  return src?.for === url ? src.src : url
}
