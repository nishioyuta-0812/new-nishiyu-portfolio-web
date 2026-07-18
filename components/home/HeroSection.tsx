'use client';

import { TypingTitle } from '@/components/home/TypingTitle';
import { Button } from '@/components/ui/button';
import type { SeedPhase } from '@/hooks/use-seed-awakening';
import Link from 'next/link';

const JOB_TITLES = ['Software Engineer', 'フルスタックエンジニア'] as const;

/**
 * 覚醒中の色(#a855f7 / #c084fc 等)はシネマ演出の検疫ゾーンとして
 * リテラルのまま維持する。アイドル時の色はトークンを使う。
 */

interface HeroSectionProps {
  phase: SeedPhase;
  isVisible: boolean;
  isBooted: boolean;
  onAvatarActivate: () => void;
}

export const HeroSection = ({
  phase,
  isVisible,
  isBooted,
  onAvatarActivate,
}: HeroSectionProps) => {
  const isAwakening = phase === 'shatter' || phase === 'awaken' || phase === 'power';

  return (
    <section className="flex min-h-screen flex-col items-center justify-center gap-10 text-center">
      {/* Profile Image with HUD frame */}
      <div
        className={`relative transition-all duration-1000 transform ${
          isVisible ? 'translate-y-0 opacity-100 scale-100' : '-translate-y-20 opacity-0 scale-90'
        }`}
      >
        {/* Target lock frame */}
        <div className="absolute -inset-6 transition-all duration-500">
          <svg viewBox="0 0 200 200" className="h-full w-full" style={{
            animation: `rotate ${phase === 'shatter' || phase === 'awaken' ? '2s' : phase === 'power' ? '4s' : '20s'} linear infinite`,
          }}>
            <circle cx="100" cy="100" r="90" fill="none"
              stroke={phase !== 'idle' && phase !== 'settle' ? '#a855f7' : 'hsl(210 100% 56%)'}
              strokeWidth={phase === 'shatter' || phase === 'awaken' ? '0.8' : '0.3'}
              opacity={phase === 'shatter' || phase === 'awaken' ? '0.7' : phase === 'power' ? '0.5' : '0.3'}
              strokeDasharray="10 5" />
          </svg>
        </div>
        <div className="absolute -inset-4 transition-all duration-500">
          <svg viewBox="0 0 180 180" className="h-full w-full" style={{
            animation: `rotate ${phase === 'shatter' || phase === 'awaken' ? '1.5s' : phase === 'power' ? '3s' : '15s'} linear infinite reverse`,
          }}>
            <circle cx="90" cy="90" r="80" fill="none"
              stroke={phase !== 'idle' && phase !== 'settle' ? '#c084fc' : 'hsl(44 80% 55%)'}
              strokeWidth={phase === 'shatter' || phase === 'awaken' ? '0.8' : '0.3'}
              opacity={phase === 'shatter' || phase === 'awaken' ? '0.6' : phase === 'power' ? '0.4' : '0.2'}
              strokeDasharray="5 10" />
          </svg>
        </div>

        {/* HUD corner brackets */}
        <div className="pointer-events-none absolute -inset-3">
          {(['top-0 left-0 border-t-2 border-l-2', 'top-0 right-0 border-t-2 border-r-2', 'bottom-0 left-0 border-b-2 border-l-2', 'bottom-0 right-0 border-b-2 border-r-2'] as const).map((pos, i) => (
            <div key={i} className={`absolute h-4 w-4 ${pos} transition-colors duration-500 ${
              isAwakening ? 'border-[#a855f7]/80' : 'border-primary/50'
            }`} />
          ))}
        </div>

        <div
          className="relative h-36 w-36 cursor-pointer overflow-hidden rounded-full border active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent/60"
          role="button"
          tabIndex={0}
          aria-label="SEED覚醒エフェクトを発動"
          onClick={onAvatarActivate}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onAvatarActivate(); } }}
          style={{
            borderColor: isAwakening
              ? 'rgba(168, 85, 247, 0.7)'
              : phase === 'settle'
                ? 'rgba(168, 85, 247, 0.25)'
                : 'rgba(30, 144, 255, 0.3)',
            boxShadow: (phase === 'awaken' || phase === 'power')
              ? undefined
              : phase === 'settle'
                ? '0 0 40px rgba(168, 85, 247, 0.15)'
                : '0 0 30px rgba(30, 144, 255, 0.2), inset 0 0 20px rgba(30, 144, 255, 0.1)',
            animation: (phase === 'awaken' || phase === 'power')
              ? 'avatar-purple-aura 2s ease-out forwards'
              : phase === 'shatter'
                ? 'avatar-seed-zoom 1s ease-out forwards'
                : 'float 6s ease-in-out infinite',
            transition: 'border-color 0.5s, box-shadow 0.5s',
          }}
        >
          <img
            src="/images/yutaicon.JPG"
            alt="西尾悠太のプロフィール写真"
            width={144}
            height={144}
            className="h-full w-full object-cover"
          />
          {/* Purple iris overlay during awakening */}
          <div className={`absolute inset-0 transition-all duration-500 ${
            phase === 'shatter' || phase === 'awaken'
              ? 'bg-[#a855f7]/25'
              : phase === 'power'
                ? 'bg-[#a855f7]/10'
                : 'bg-gradient-to-b from-primary/5 to-transparent'
          }`} style={
            phase === 'awaken' ? { animation: 'iris-purple-overlay 1.5s ease-out forwards' } : {}
          } />
        </div>

        {/* Status label */}
        <div className={`absolute -bottom-6 left-1/2 -translate-x-1/2 rounded-sm border bg-card/80 px-3 py-0.5 transition-all duration-500 ${
          isAwakening ? 'border-[#a855f7]/50' : 'border-primary/20'
        }`}>
          <span className={`font-mono text-[10px] tracking-[0.25em] transition-colors duration-500 ${
            isAwakening ? 'text-[#c084fc]' : 'text-primary/60'
          }`}>
            {isAwakening ? 'SEED MODE' : 'PILOT VERIFIED'}
          </span>
        </div>
      </div>

      {/* Name and Title */}
      <div className={`mt-4 space-y-5 transition-all duration-1000 delay-300 transform ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      }`}>
        <h1 className="font-jp text-[length:var(--text-display)] font-bold tracking-wide text-foreground text-glow">
          西尾 悠太
        </h1>
        <TypingTitle titles={JOB_TITLES} isActive={isBooted} />
        <p className="mx-auto max-w-[40rem] leading-relaxed text-muted-foreground sm:text-lg">
          5年以上のWeb開発経験を持つフルスタックエンジニアです。
          モダンな技術スタックを活用し、ユーザー体験と技術的完成度の両立を追求しています。
        </p>
      </div>

      {/* Action Buttons */}
      <div className={`flex flex-col gap-4 sm:flex-row transition-all duration-1000 delay-500 transform ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      }`}>
        <Button asChild size="lg" variant="hud">
          <Link href="/projects">
            <span className="flex items-center gap-2">
              <span className="font-mono text-xs opacity-60">▶</span>
              VIEW PROJECTS
            </span>
          </Link>
        </Button>
        <Button asChild size="lg" variant="hudOutline">
          <Link href="/contact">
            <span className="flex items-center gap-2">
              <span className="font-mono text-xs opacity-60">◇</span>
              CONTACT ME
            </span>
          </Link>
        </Button>
      </div>

      {/* Scroll indicator */}
      <div className={`mt-8 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <div className="flex flex-col items-center gap-2">
          <span className="font-mono text-[10px] tracking-[0.25em] text-muted-foreground/70">SCROLL</span>
          <div className="h-8 w-[1px] animate-pulse bg-gradient-to-b from-primary/40 to-transparent" />
        </div>
      </div>
    </section>
  );
};
