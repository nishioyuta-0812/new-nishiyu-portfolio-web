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
          className="flex items-center gap-3 py-3 hover:text-highlight aria-[current=page]:text-highlight md:last:rounded-full md:last:border md:last:border-line md:last:px-5 md:last:py-2.5 md:last:hover:border-current"
        >
          {label}
          {href === '/contact' && <ArrowUpRight aria-hidden size={20} />}
        </Link>
      ))}
    </nav>
  );
};
