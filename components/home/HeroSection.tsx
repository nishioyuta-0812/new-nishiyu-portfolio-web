import { Starfield } from '@/components/home/Starfield';
import type { SeedPhase } from '@/hooks/use-seed-awakening';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

interface HeroSectionProps {
  phase: SeedPhase;
  onAvatarActivate: () => void;
}

export const HeroSection = ({ phase, onAvatarActivate }: HeroSectionProps) => {
  const charged = phase === 'awaken' || phase === 'power';
  const isAwakening = phase === 'shatter' || charged;
  const fast = phase === 'shatter' || phase === 'awaken';
  const activeOrbit = phase === 'descend' || isAwakening;

  return (
    <section className="relative isolate [--avatar:min(48vw,194px)] md:[--avatar:min(17.5vw,252px)]">
      <Starfield phase={phase} />
      <div className="orbital-width relative grid items-center justify-items-center py-10 text-center md:min-h-[clamp(480px,57vh,566px)] md:grid-cols-[minmax(0,1fr)_calc(2*var(--avatar))_minmax(0,1fr)] md:pb-0 md:pt-8 md:text-left">
        <div className="max-w-full md:justify-self-start">
          <p className="flex items-center justify-center gap-3 text-[clamp(0.9375rem,1.4vw,1.25rem)] font-medium tracking-wide text-highlight md:justify-start md:before:h-0.5 md:before:w-6 md:before:bg-secondary">
            Software Engineer
          </p>
          <h1 className="mt-2 [word-break:keep-all] font-jp text-[46px] font-bold leading-tight tracking-[0.015em] md:mt-3 md:text-[clamp(2.5rem,5.3vw,4.75rem)]">
            西尾 悠太
          </h1>
          <p className="mt-3 hidden text-[clamp(1.125rem,2vw,1.875rem)] tracking-wider text-subtle md:block">
            Yuta Nishio
          </p>
        </div>

        <div className="relative grid h-[calc(1.94*var(--avatar))] place-items-center">
          <svg
            aria-hidden
            viewBox="-300 -120 600 240"
            fill="none"
            stroke="currentColor"
            strokeWidth=".4"
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 w-[calc(6*var(--avatar))] max-w-none overflow-visible bg-orbit text-primary"
          >
            <g transform="rotate(-13)">
              <ellipse rx="275" ry="73" opacity=".28" />
              <ellipse rx="267" ry="70" opacity=".16" />
              <ellipse rx="182" ry="70" strokeDasharray="1 2.5" opacity=".6" />
              <circle cx="145" cy="-42.3" r="1.7" className="fill-secondary stroke-none" />
              <circle cx="-145" cy="42.3" r="1.4" className="fill-highlight" />
            </g>
            <circle r="77" opacity=".25" />
            <circle
              r="68"
              stroke={activeOrbit ? '#a855f7' : undefined}
              strokeDasharray={isAwakening ? '7 3.5' : '.4 2.57'}
              strokeWidth={fast ? 2.5 : 2}
              opacity={fast ? 0.7 : phase === 'power' ? 0.5 : 0.65}
              className={isAwakening ? 'origin-center [transform-box:fill-box] motion-safe:animate-spin' : undefined}
              style={{ animationDuration: fast ? '2s' : '4s' }}
            />
            <circle r="62" pathLength="360" strokeDasharray="60 120" strokeWidth=".8" />
            <path d="M-81 0h8M81 0h-8M0-81v8M0 81v-8" className="stroke-secondary" />
            <circle
              r="53"
              stroke={activeOrbit ? '#c084fc' : undefined}
              strokeDasharray={isAwakening ? '3 6' : undefined}
              strokeWidth={fast ? 0.8 : 0.4}
              opacity={fast ? 0.6 : phase === 'power' ? 0.4 : 1}
              className={isAwakening ? 'origin-center [transform-box:fill-box] motion-safe:animate-spin' : undefined}
              style={{ animationDuration: fast ? '1.5s' : '3s', animationDirection: 'reverse' }}
            />
          </svg>
          <button
            type="button"
            aria-label="SEED覚醒エフェクトを発動"
            onClick={({ currentTarget }) => {
              if (phase !== 'idle') return;
              const { top, bottom, height } = currentTarget.getBoundingClientRect();
              const extra = height * 0.4 + 8; // 1.8 倍の拡大と画面の揺れ（上下最大 8px）を見込む
              if (top < extra || bottom + extra > window.innerHeight) {
                currentTarget.scrollIntoView({
                  block: 'center',
                  inline: 'nearest',
                  behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
                });
              }
              onAvatarActivate();
            }}
            className="relative h-[var(--avatar)] w-[var(--avatar)] overflow-hidden rounded-full border border-primary/30 shadow-glow-md transition-[border-color,box-shadow] duration-500 hover:border-highlight"
            style={{
              borderColor: isAwakening ? 'rgba(168, 85, 247, 0.7)'
                : phase === 'settle' ? 'rgba(168, 85, 247, 0.25)' : undefined,
              boxShadow: phase === 'settle' ? '0 0 40px rgba(168, 85, 247, 0.15)' : undefined,
              animation: charged ? 'avatar-purple-aura 2s ease-out forwards'
                : phase === 'shatter' ? 'avatar-seed-zoom 1s ease-out forwards' : undefined,
            }}
          >
            <Image src="/images/yutaicon.JPG" alt="西尾悠太のプロフィール写真" width={400} height={400} priority />
            <span
              className={`absolute inset-0 transition-colors duration-500 ${
                fast ? 'bg-[#a855f7]/25'
                  : phase === 'power' ? 'bg-[#a855f7]/10' : ''
              }`}
              style={phase === 'awaken' ? { animation: 'iris-purple-overlay 1.5s ease-out forwards' } : undefined}
            />
          </button>
          {isAwakening && (
            <span className="absolute left-1/2 top-[80%] -translate-x-1/2 whitespace-nowrap rounded-sm border border-[#a855f7]/50 bg-card/90 px-3 py-1 font-mono text-[10px] tracking-[0.25em] text-[#c084fc]">
              SEED MODE
            </span>
          )}
        </div>

        <div className="w-full max-w-[346px] md:justify-self-end">
          <p className="text-left text-[clamp(0.875rem,1.13vw,1rem)] leading-[1.9] text-foreground/[0.82] [text-wrap:pretty] md:leading-loose md:[text-wrap:balance]">
            5年以上のWeb開発経験を持つフルスタックエンジニアです。
            モダンな技術スタックを活用し、ユーザー体験と技術的完成度の両立を追求しています。
          </p>
          <Link href="/about" className="orbital-link mt-3 border-b border-primary md:mt-5">
            私について <ArrowRight aria-hidden size={18} className="text-highlight" />
          </Link>
        </div>
      </div>
    </section>
  );
};
