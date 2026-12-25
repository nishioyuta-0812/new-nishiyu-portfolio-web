'use client';

import { NAV_ITEMS } from '@/lib/navigation';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export const Navigation = ({ onNavigate }: { onNavigate?: () => void }) => {
  const pathname = usePathname();

  return (
    <nav
      aria-label="メインナビゲーション"
      className={onNavigate
        ? 'grid gap-1'
        : 'hidden items-center gap-[3vw] [@media(min-width:48em)]:flex'}
    >
      {NAV_ITEMS.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          onClick={onNavigate}
          aria-current={pathname === href ? 'page' : undefined}
          className="flex items-center gap-3 py-3 hover:text-highlight aria-[current=page]:text-highlight [@media(min-width:48em)]:last:rounded-full [@media(min-width:48em)]:last:border [@media(min-width:48em)]:last:border-line [@media(min-width:48em)]:last:px-5 [@media(min-width:48em)]:last:py-2.5 [@media(min-width:48em)]:last:hover:border-current"
        >
          {label}
          {href === '/contact' && <ArrowUpRight aria-hidden size={20} />}
        </Link>
      ))}
    </nav>
  );
};
