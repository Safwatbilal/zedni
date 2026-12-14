import { Capacitor } from '@capacitor/core'
import { SecureStoragePlugin } from 'capacitor-secure-storage-plugin'

// Trusted device (docs/backend-auth.md): after a correct OTP the backend returns a deviceToken. It is stored
// like the session: Keystore / Keychain in the app, localStorage on the web.
// The next login with the same number sends it and skips the OTP. Logout keeps it (the device stays trusted).
// Another number or another device has no valid token, so it gets an OTP, and the new token replaces the old one.
const KEY = 'zedni-device-token'
const IS_APP = Capacitor.isNativePlatform()

export async function getDeviceToken(): Promise<string | null> {
  if (!IS_APP) return localStorage.getItem(KEY)
  try {
    return (await SecureStoragePlugin.get({ key: KEY })).value
  } catch {
    return null // not saved yet
  }
}

export async function setDeviceToken(token: string): Promise<void> {
  if (!IS_APP) return localStorage.setItem(KEY, token)
  await SecureStoragePlugin.set({ key: KEY, value: token }).catch(() => undefined)
}

