import type { iconName } from '@/assets/icons/iconRenderer/types'

// تبويبات القائمة السفلية (متل nav-config تبع student). «حسابي» آخر تبويب.
// «الرئيسية» و«صحّح الأخطاء» إلهن شاشات هلق؛ الباقي بيشتغل لما تنبنى شاشاته (ready: false).
export type NavItem = { key: string; labelKey: string; href: string; match?: string[]; icon: iconName; activeIcon: iconName; ready: boolean }

export const BOTTOM_TABS: NavItem[] = [
  { key: 'home', labelKey: 'nav.home', href: '/home', match: ['/home', '/subject', '/lesson'], icon: 'home_outlined', activeIcon: 'home_filled', ready: true },
  { key: 'level', labelKey: 'nav.level', href: '/level', icon: 'level_outlined', activeIcon: 'level_filled', ready: true },
  { key: 'mistakes', labelKey: 'nav.mistakes', href: '/mistakes', icon: 'redo_outlined', activeIcon: 'redo_filled', ready: true },
  { key: 'account', labelKey: 'nav.account', href: '/account', icon: 'user_outlined', activeIcon: 'user_filled', ready: true },
]
