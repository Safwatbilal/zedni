// This device's id: a subscription code is bound to it (one code = one device, once).
// Made on first use and saved. TODO: in the app, prefer the Capacitor device id (@capacitor/device), which survives clearing app data.
const KEY = 'zedni:device'

export function deviceId(): string {
  let id = localStorage.getItem(KEY)
  if (!id) {
    id = crypto.randomUUID()
    localStorage.setItem(KEY, id)
  }
  return id
}
