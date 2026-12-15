/**
 * Every lesson and subject unlocked, as if the student had every subscription (testing only).
 * With VITE_UNLOCK_ALL=true in .env; must be false before launch.
 * Subscriptions are not on the backend yet, so without it only the free lessons open.
 */
export const UNLOCK_ALL = import.meta.env.VITE_UNLOCK_ALL === 'true'
