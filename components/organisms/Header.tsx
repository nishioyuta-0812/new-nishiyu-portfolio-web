"use client";

import { Logo } from '@/components/atoms/Logo';
import { SystemClock } from '@/components/atoms/SystemClock';
import { MobileMenu } from '@/components/molecules/MobileMenu';
import { Navigation } from '@/components/molecules/Navigation';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 10);
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-500 ease-in-out ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div
        className={`relative transition-all duration-500 ${
          isScrolled
            ? 'border-b border-primary/10 bg-background/80 backdrop-blur-md'
            : 'bg-transparent'
        }`}
      >
        <div className="relative mx-auto flex h-14 max-w-7xl items-center px-4 sm:px-6 lg:px-8">
          {/* Left: Logo + System Status */}
          <Link href="/" className="group mr-6 flex items-center gap-3">
            <Logo />
            <div className="flex flex-col">
              <span className="text-base font-bold tracking-[0.2em] text-foreground">
                NISHIYU
              </span>
              <span className="hidden font-mono text-[9px] tracking-[0.25em] text-primary/50 sm:block">
                SYSTEM ACTIVE
              </span>
            </div>
          </Link>

          {/* Center: Navigation */}
          <div className="flex-1">
            <Navigation />
          </div>

          {/* Right: System Time HUD */}
          <div className="mr-2 hidden items-center md:flex">
            <SystemClock />
          </div>

          <MobileMenu />
        </div>
      </div>
    </header>
  );
};
