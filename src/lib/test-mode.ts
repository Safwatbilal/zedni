/**
 * Test mode: login and register accept any values (even empty) without a server.
 * Only with VITE_TEST_MODE=true in .env; without it everything is normal (field checks + the API).
 */
export const TEST_MODE = import.meta.env.VITE_TEST_MODE === 'true'

/**
 * Every lesson and subject unlocked, as if the student had every subscription (testing only).
 * With VITE_UNLOCK_ALL=true in .env; must be false before launch.
 */
export const UNLOCK_ALL = import.meta.env.VITE_UNLOCK_ALL === 'true'
