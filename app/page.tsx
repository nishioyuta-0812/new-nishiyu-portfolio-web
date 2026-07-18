'use client';

import { BootSequence } from '@/components/home/BootSequence';
import { HeroSection } from '@/components/home/HeroSection';
import { SeedAwakening } from '@/components/home/SeedAwakening';
import { SkillsSection } from '@/components/home/SkillsSection';
import { Starfield } from '@/components/home/Starfield';
import { Reveal } from '@/components/molecules/Reveal';
import { CtaPanel } from '@/components/organisms/CtaPanel';
import { Button } from '@/components/ui/button';
import { useSeedAwakening } from '@/hooks/use-seed-awakening';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';

const BOOT_REVEAL_MS = 1100;

export default function Home() {
  const [isBooted, setIsBooted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [bootAnimDone, setBootAnimDone] = useState(false);
  const bootRevealTimerRef = useRef<NodeJS.Timeout>();
  const { phase, trigger } = useSeedAwakening();

  const handleBootComplete = useCallback(() => {
    setIsBooted(true);
    setIsVisible(true);
    bootRevealTimerRef.current = setTimeout(() => setBootAnimDone(true), BOOT_REVEAL_MS);
  }, []);

  useEffect(() => {
    return () => {
      if (bootRevealTimerRef.current) clearTimeout(bootRevealTimerRef.current);
    };
  }, []);

  return (
    <div className="relative overflow-hidden bg-background">
      {!isBooted && <BootSequence onComplete={handleBootComplete} />}

      <Starfield phase={phase} />
      <div className="pointer-events-none fixed inset-0 bg-hud-grid opacity-[0.02]" />
      <div className="pointer-events-none fixed inset-0 bg-noise opacity-[0.03]" />
      <div className="pointer-events-none fixed inset-x-0 top-0 h-[50vh] bg-top-vignette" />

      <SeedAwakening phase={phase} />

      <div
        className={`relative z-10 mx-auto flex max-w-7xl flex-col gap-section px-4 py-8 transition-all duration-1000 sm:px-6 md:py-16 lg:px-8 ${
          isBooted ? 'opacity-100' : 'opacity-0'
        }`}
        style={
          phase === 'shatter'
            ? { animation: 'screen-shake 800ms ease-out' }
            : isBooted && !bootAnimDone
              ? { animation: 'cockpit-boot 1s ease-out' }
              : {}
        }
      >
        <HeroSection
          phase={phase}
          isVisible={isVisible}
          isBooted={isBooted}
          onAvatarActivate={trigger}
        />
        <SkillsSection />
        <Reveal>
          <CtaPanel
            label="TRANSMISSION"
            title="プロジェクトに興味がありますか？"
            description="お気軽にご連絡ください。新しい挑戦をお待ちしています。"
          >
            <Button asChild size="lg" variant="hud">
              <Link href="/contact">
                <span className="flex items-center gap-2">
                  <span className="font-mono text-xs opacity-60">◈</span>
                  お問い合わせ
                </span>
              </Link>
            </Button>
          </CtaPanel>
        </Reveal>
      </div>
    </div>
  );
}
