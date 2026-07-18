'use client';

import type { SeedPhase } from '@/hooks/use-seed-awakening';
import { cn } from '@/lib/utils';

const STAR_COUNT = 15;

interface Star {
  left: string;
  top: string;
  size: number;
  duration: string;
  delay: string;
  isGold: boolean;
}

/** index由来の決定論的な擬似乱数(SSR/CSRで同一 → hydration安全) */
const pseudoRandom = (index: number, salt: number): number => {
  const x = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const STARS: readonly Star[] = Array.from({ length: STAR_COUNT }, (_, i) => ({
  left: `${(pseudoRandom(i, 1) * 100).toFixed(2)}%`,
  top: `${(pseudoRandom(i, 2) * 100).toFixed(2)}%`,
  size: 1 + Math.round(pseudoRandom(i, 3) * 2),
  duration: `${(2.5 + pseudoRandom(i, 4) * 3).toFixed(2)}s`,
  delay: `${(pseudoRandom(i, 5) * 3).toFixed(2)}s`,
  isGold: i % 5 === 0,
}));

interface StarfieldProps {
  phase: SeedPhase;
}

export const Starfield = ({ phase }: StarfieldProps) => {
  const isCharged = phase === 'shatter' || phase === 'awaken' || phase === 'power';
  const isSettling = phase === 'settle';

  return (
    <div className="pointer-events-none fixed inset-0 z-10" aria-hidden="true">
      {STARS.map((star, i) => (
        <span
          key={i}
          className={cn(
            'absolute rounded-full transition-colors duration-500',
            isCharged
              ? 'bg-accent shadow-[0_0_8px_hsl(var(--accent)/0.8)]'
              : isSettling
                ? 'bg-accent/70 shadow-[0_0_5px_hsl(var(--accent)/0.5)]'
                : star.isGold
                  ? 'bg-secondary/80 shadow-[0_0_4px_hsl(var(--secondary)/0.4)]'
                  : 'bg-primary/80 shadow-[0_0_4px_hsl(var(--primary)/0.4)]'
          )}
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            animation: `twinkle ${isCharged ? '0.6s' : star.duration} ease-in-out ${star.delay} infinite alternate`,
          }}
        />
      ))}
    </div>
  );
};
