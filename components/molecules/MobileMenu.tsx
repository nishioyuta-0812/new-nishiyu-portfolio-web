'use client';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { NAV_ITEMS } from '@/lib/navigation';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

export const MobileMenu = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex flex-1 items-center justify-end md:hidden">
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="relative h-10 w-10 rounded-sm border border-primary/20 bg-card/60 backdrop-blur-sm transition-all duration-300 hover:border-primary/40 hover:bg-primary/10"
          >
            <div className="relative h-6 w-6">
              <Menu className={`h-5 w-5 text-primary/70 transition-all duration-300 ${isOpen ? 'rotate-90 opacity-0' : 'rotate-0 opacity-100'}`} />
              <X className={`absolute left-0.5 top-0 h-4 w-4 text-primary/70 transition-all duration-300 ${isOpen ? 'rotate-0 opacity-100' : '-rotate-90 opacity-0'}`} />
            </div>
            <span className="sr-only">メニューを開く</span>
          </Button>
        </SheetTrigger>

        <SheetContent
          side="right"
          className="w-72 border-l border-primary/10 bg-background/95 p-0 backdrop-blur-xl"
        >
          {/* Header */}
          <div className="border-b border-primary/10 p-6">
            <div className="flex items-center gap-3">
              <div className="h-2 w-2 rounded-full bg-secondary/60" />
              <span className="font-mono text-xs tracking-[0.25em] text-secondary/50">NAVIGATION</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex flex-col gap-1 p-4">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="group relative"
                >
                  <div
                    className={`relative z-10 flex items-center gap-4 rounded-sm px-4 py-3 transition-all duration-300 ${
                      isActive
                        ? 'border border-primary/20 bg-primary/10'
                        : 'hover:bg-primary/5'
                    }`}
                  >
                    <span className={`font-mono text-[10px] ${isActive ? 'text-secondary/60' : 'text-primary/30'}`}>
                      {item.code}
                    </span>
                    <div className="flex-1">
                      <div
                        className={`font-mono text-sm tracking-wider transition-all duration-300 ${
                          isActive ? 'text-primary' : 'text-primary/50 group-hover:text-primary/80'
                        }`}
                      >
                        {item.label}
                      </div>
                    </div>

                    {/* Active indicator */}
                    {isActive && <div className="h-1.5 w-1.5 rounded-full bg-primary/80" />}
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Footer */}
          <div className="absolute bottom-0 left-0 right-0 border-t border-primary/10 p-6">
            <div className="flex items-center justify-center gap-2">
              <div className="h-1 w-1 rounded-full bg-primary/30" />
              <span className="text-center font-mono text-[10px] tracking-[0.25em] text-primary/30">
                SEED OS v2.0
              </span>
              <div className="h-1 w-1 rounded-full bg-primary/30" />
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
};
