'use client';

import { BootSequence } from '@/components/home/BootSequence';
import { HeroSection } from '@/components/home/HeroSection';
import { ProjectsSection } from '@/components/home/ProjectsSection';
import { SeedAwakening } from '@/components/home/SeedAwakening';
import { SkillsSection } from '@/components/home/SkillsSection';
import { useSeedAwakening } from '@/hooks/use-seed-awakening';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const { phase, trigger } = useSeedAwakening();

  return (
    <div className="orbital-home overflow-hidden antialiased">
      <BootSequence />
      <SeedAwakening phase={phase} />
      <div
        className="relative z-10"
        style={phase === 'shatter' ? { animation: 'screen-shake 800ms ease-out' } : undefined}
      >
        <HeroSection phase={phase} onAvatarActivate={trigger} />
        <div className="orbital-width divide-y divide-line border-t border-line">
          <ProjectsSection />
          <SkillsSection />
          <section className="flex flex-col items-start justify-between gap-4 py-12 md:flex-row md:items-center md:py-[5.5rem]">
            <h2 className="text-4xl md:text-[clamp(2.25rem,5.2vw,4.75rem)] font-semibold leading-tight tracking-tight">
              <Link href="/contact" className="flex items-center gap-4 hover:text-highlight">
                Contact
                <ArrowUpRight aria-hidden size="1em" className="text-highlight" strokeWidth={1.5} />
              </Link>
            </h2>
            <p className="text-sm text-subtle md:text-[15px]">お気軽にご相談ください。</p>
          </section>
        </div>
      </div>
    </div>
  );
}
