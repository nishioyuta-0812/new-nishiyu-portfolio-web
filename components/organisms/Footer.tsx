'use client';

import { Logo } from '@/components/atoms/Logo';
import { StatusIndicator } from '@/components/atoms/StatusIndicator';
import { FaGithub } from 'react-icons/fa';
import { BsTwitterX } from 'react-icons/bs';
import { SiGmail } from 'react-icons/si';

const SOCIAL_LINKS = [
  { icon: FaGithub, href: 'https://github.com/nishioyuta-0812', label: 'GitHub' },
  { icon: BsTwitterX, href: 'https://x.com/yutakun_27', label: 'X' },
  { icon: SiGmail, href: 'mailto:yutanishi0812@gmail.com', label: 'Email' },
] as const;

export const Footer = () => {
  return (
    <footer className="relative overflow-hidden border-t border-primary/10 bg-background">
      {/* Ambient glow */}
      <div className="absolute left-1/2 top-0 h-[1px] w-[600px] -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-12 lg:px-8">
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          {/* Left: Logo + Status */}
          <div className="flex flex-col items-center gap-3 md:items-start">
            <div className="flex items-center gap-3">
              <Logo />
              <div className="flex flex-col">
                <span className="text-base font-bold tracking-[0.2em] text-foreground">
                  NISHIYU
                </span>
                <span className="font-mono text-[9px] tracking-[0.25em] text-primary/40">
                  PORTFOLIO v2.0
                </span>
              </div>
            </div>
            <p className="font-mono text-xs text-muted-foreground/90">
              Built with Next.js &amp; Tailwind CSS
            </p>
          </div>

          {/* Right: Social Links */}
          <div className="flex gap-4">
            {SOCIAL_LINKS.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className="group relative rounded border border-primary/15 bg-card/60 p-2.5 text-primary/50 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary hover:shadow-glow-sm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon aria-hidden className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                  <span className="sr-only">{link.label}</span>
                </a>
              );
            })}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 border-t border-primary/10 pt-6">
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:justify-between">
            <p className="font-mono text-xs text-muted-foreground/90">
              © {new Date().getFullYear()} Yuta Nishio. All rights reserved.
            </p>
            <StatusIndicator label="ALL SYSTEMS NOMINAL" />
          </div>
        </div>
      </div>
    </footer>
  );
};
