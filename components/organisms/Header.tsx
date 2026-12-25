import { Logo } from '@/components/atoms/Logo';
import { MobileMenu } from '@/components/molecules/MobileMenu';
import { Navigation } from '@/components/molecules/Navigation';
import Link from 'next/link';

export const Header = () => (
  <header id="top" className="relative z-20 antialiased border-b border-line bg-background">
    <div className="orbital-width flex h-16 items-center justify-between text-sm font-medium md:h-20">
      <Link href="/" className="flex items-center gap-2 font-extrabold tracking-[0.15em] md:gap-3 md:text-base">
        <Logo />
        NISHIYU
      </Link>
      <Navigation />
      <MobileMenu />
    </div>
  </header>
);
