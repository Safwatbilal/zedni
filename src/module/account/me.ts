import { api } from '@/lib/api'
import { useAuthStore } from '@/module/auth/store/auth-store'
import { GRADES, type Grade, type User } from '@/module/auth/types'
import { clearAllContent, refreshContent } from '@/module/content/store'
import { useHomeStore } from '@/module/home/store'
import { flush } from '@/module/progress/sync'
import { pullSubscriptions } from '@/module/subscribe/subscriptions'

/**
 * The student's profile on the server (GET / PATCH /me/): name and grade. The grade decides which content the app asks
 * for (`?grade=`), so the app takes it from here, at launch and at sign-in, instead of keeping its own.
 */

const known = (g: string): g is Grade => (GRADES as readonly string[]).includes(g)

/** Bring the profile: the grade and the name on this phone follow the server. */
export async function pullMe(): Promise<User | undefined> {
  if (!useAuthStore.getState().accessToken) return
  try {
    const { data } = await api.get<User>('/me/')
    applyMe(data)
    return data
  } catch {
    return undefined // offline: keep what the phone has
  }
}

export function applyMe(me: Pick<User, 'grade' | 'fullName' | 'avatar'>) {
  if (known(me.grade) && useHomeStore.getState().grade !== me.grade) useHomeStore.getState().setGrade(me.grade)
  if (me.fullName) useAuthStore.setState({ fullName: me.fullName })
  // undefined = a server without photos yet: keep what the phone has
  if (me.avatar !== undefined) useAuthStore.setState({ avatar: me.avatar })
}

/** New profile photo (the cropped 512×512 JPEG): POST /me/avatar/ (multipart, field `avatar`) → the updated profile */
export async function uploadAvatar(photo: Blob) {
  const body = new FormData()
  body.append('avatar', photo, 'avatar.jpg')
  const { data } = await api.post<User>('/me/avatar/', body)
  applyMe(data)
}

/** Remove the photo: DELETE /me/avatar/ → the updated profile (avatar null) */
export async function removeAvatar() {
  const { data } = await api.delete<User>('/me/avatar/')
  applyMe(data)
}

/** Published grades the app has pages for (GET /grades/ ∩ the app's grades). */
export async function getGrades(): Promise<{ id: Grade; name: string }[]> {
  const { data } = await api.get<{ id: string; name: string }[]>('/grades/')
  return data.filter((g): g is { id: Grade; name: string } => known(g.id))
}

/**
 * Grade change from the profile (backend: docs/backend-ready-step1-2.md §4). In order: answers not sent yet go out,
 * the server takes the new grade, the old grade's content leaves the phone, then the new grade's manifest and
 * subscriptions load. Subscriptions stay with the grade they were bought for. Progress stays (ids are platform-wide).
 */
export async function changeGrade(grade: Grade) {
  await Promise.race([flush(), new Promise((r) => setTimeout(r, 4000))])
  const { data } = await api.patch<User>('/me/', { grade })
  await clearAllContent()
  applyMe(data)
  await Promise.all([pullSubscriptions(), refreshContent()])
}

let started = false

/** Called once at launch (main.tsx): the profile at launch and at every sign-in. */
export function startMeSync() {
  if (started) return
  started = true
  void pullMe()
  useAuthStore.subscribe((s, prev) => {
    if (s.accessToken && !prev.accessToken) void pullMe()
  })
}
