/**
 * What the backend says about each lesson of a backend subject (docs/backend-content-progress-plan.md §4.3):
 * `free` = open without a subscription, `locked` = the student has no access (no sections were sent).
 * Filled by the content store whenever lessons are put into LESSONS. Kept in its own module so the home
 * store can read it without importing the content store.
 */
export const lessonFlags: Record<string, { free: boolean; locked: boolean }> = {}
