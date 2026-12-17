import { useEffect } from 'react'
import { App } from '@capacitor/app'
import { Capacitor } from '@capacitor/core'
import { create } from 'zustand'
import { useSubscribeSheet } from './store'

// Each step of the subscribe page has its own link, so the admin can send it on WhatsApp (2026-12-16):
//   https://zedni.sy/subscribe                 the first step: pick subjects and message us on WhatsApp
//   https://zedni.sy/subscribe/code            "I have a code": the student types the code the admin sent
// In the app the link arrives from Android (appUrlOpen, or the launch link on a cold start); on the web it is the page's URL.
// A student who isn't signed in keeps it until they are: the page opens from AppShell, which only shows after sign-in.

export const SUBSCRIBE_LINK = 'https://zedni.sy/subscribe'
export const SUBSCRIBE_CODE_LINK = `${SUBSCRIBE_LINK}/code`

type Pending = { step: 'how' | 'code' }

/** A subscribe link waiting to be opened (until the student is signed in) */
const usePendingLink = create<{ link: Pending | null; set: (link: Pending | null) => void }>()((set) => ({ link: null, set: (link) => set({ link }) }))

/** Reads a link: zedni.sy/subscribe[/code], the app's own path (/subscribe[/code]) or zedni://subscribe[/code] */
export function parseSubscribeLink(url: string): Pending | null {
  let u: URL
  try {
    u = new URL(url, 'https://zedni.sy')
  } catch {
    return null
  }
  // zedni://subscribe/code: "subscribe" is the host there
  const path = (u.protocol === 'zedni:' ? `/${u.host}${u.pathname}` : u.pathname).replace(/\/+$/, '')
  if (path === '/subscribe') return { step: 'how' }
  if (path === '/subscribe/code') return { step: 'code' }
  return null
}

const take = (url: string | undefined) => {
  const link = url ? parseSubscribeLink(url) : null
  if (link) usePendingLink.getState().set(link)
}

/** Called once at launch: picks up the link the app (or the web page) was opened with, and the ones that come later */
export function startSubscribeLinks() {
  if (!Capacitor.isNativePlatform()) return take(window.location.href)
  App.getLaunchUrl()
    .then((r) => take(r?.url))
    .catch(() => {})
  App.addListener('appUrlOpen', (e) => take(e.url))
}

/** Inside AppShell (signed in only): opens the subscribe page at the linked step */
export function useOpenSubscribeLink() {
  const link = usePendingLink((s) => s.link)
  useEffect(() => {
    if (!link) return
    usePendingLink.getState().set(null)
    useSubscribeSheet.getState().show({ step: link.step })
  }, [link])
}
