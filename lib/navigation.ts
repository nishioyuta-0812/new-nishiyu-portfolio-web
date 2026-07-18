export interface NavItem {
  href: string;
  label: string;
  code: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { href: '/', label: 'HOME', code: '01' },
  { href: '/about', label: 'ABOUT', code: '02' },
  { href: '/projects', label: 'PROJECTS', code: '03' },
  { href: '/skills', label: 'SKILLS', code: '04' },
  { href: '/blog', label: 'BLOG', code: '05' },
  { href: '/contact', label: 'CONTACT', code: '06' },
] as const;
