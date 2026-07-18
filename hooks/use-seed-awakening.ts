'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

export type SeedPhase = 'idle' | 'descend' | 'shatter' | 'awaken' | 'power' | 'settle';

/**
 * SEED覚醒のフェーズタイムライン(検証済みの原実装値・変更禁止):
 * descend 0ms → shatter 1200ms → awaken 2200ms → power 3800ms → settle 4800ms → idle 5800ms
 */
const PHASE_SCHEDULE: ReadonlyArray<{ phase: SeedPhase; at: number }> = [
  { phase: 'shatter', at: 1200 },
  { phase: 'awaken', at: 2200 },
  { phase: 'power', at: 3800 },
  { phase: 'settle', at: 4800 },
];
const RESET_AT = 5800;

interface SeedAwakeningState {
  phase: SeedPhase;
  isActive: boolean;
  trigger: () => void;
}

export function useSeedAwakening(): SeedAwakeningState {
  const [phase, setPhase] = useState<SeedPhase>('idle');
  const [isActive, setIsActive] = useState(false);
  const timersRef = useRef<NodeJS.Timeout[]>([]);

  const trigger = useCallback(() => {
    if (isActive) return;
    setIsActive(true);

    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];

    setPhase('descend');
    PHASE_SCHEDULE.forEach(({ phase: nextPhase, at }) => {
      timersRef.current.push(setTimeout(() => setPhase(nextPhase), at));
    });
    timersRef.current.push(
      setTimeout(() => {
        setPhase('idle');
        setIsActive(false);
      }, RESET_AT)
    );
  }, [isActive]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  return { phase, isActive, trigger };
}
