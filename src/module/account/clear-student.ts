import { useAuthStore } from '@/module/auth/store/auth-store'
import { clearAllContent } from '@/module/content/store'
import { useExamAttempts } from '@/module/exam/store'
import { useMistakes } from '@/module/lesson/mistakes'
import { useProgress } from '@/module/lesson/progress'
import { useRounds } from '@/module/lesson/rounds'
import { useQStates } from '@/module/progress/states'
import { forgetSince } from '@/module/progress/sync'
import { useParent } from './parent'

/**
 * Signing out (by the student, session expired, or another device signed in: sessionReplaced) leaves nothing of the
 * student on the phone, so the next student never sees it: downloaded content, question states, mistakes, section
 * scores, exam attempts, rounds, the parent's number. Answers not sent yet stay in the outbox, tied to their student
 * (progress/outbox.ts), and go out when that student signs in here again. After a sign-in, request 5 brings the
 * progress back from the server (progress/sync.ts).
 */
export function clearStudentData() {
  useQStates.setState({ items: {} })
  useMistakes.setState({ items: {} })
  useProgress.setState({ sections: {}, last: undefined })
  useExamAttempts.setState({ attempts: [] })
  useRounds.setState({ by: {} })
  useParent.setState({ phone: '' })
  forgetSince()
  void clearAllContent()
}

let started = false

/** Called once at launch (main.tsx). */
export function startClearOnSignOut() {
  if (started) return
  started = true
  useAuthStore.subscribe((s, prev) => {
    if (prev.accessToken && !s.accessToken) clearStudentData()
  })
}
