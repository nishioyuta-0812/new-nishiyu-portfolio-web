'use client';

import { NAV_ITEMS } from '@/lib/navigation';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export const Navigation = () => {
  const pathname = usePathname();

  return (
    <nav className="hidden items-center justify-center gap-1 md:flex" aria-label="メインナビゲーション">
      {NAV_ITEMS.map((item) => {
        const isActive = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'group relative flex items-center gap-1.5 px-3 py-2 text-xs font-semibold uppercase tracking-[0.15em] transition-colors duration-300',
              isActive
                ? 'text-foreground'
                : 'text-muted-foreground/70 hover:text-foreground/90'
            )}
          >
            <span
              className={cn(
                'font-mono text-[10px] font-normal transition-colors duration-300',
                isActive ? 'text-secondary' : 'text-muted-foreground/60 group-hover:text-primary/80'
              )}
            >
              {item.code}
            </span>
            <span>{item.label}</span>
            <span
              className={cn(
                'absolute inset-x-3 bottom-0 h-px origin-left bg-primary transition-transform duration-300',
                isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-50'
              )}
            />
          </Link>
        );
      })}
    </nav>
  );
};
