'use client';

import { useEffect, useRef, useState } from 'react';

const BOOT_MESSAGES = [
  'INITIALIZING SEED OS v2.0...',
  'LOADING PILOT DATA...',
  'PHASE SHIFT ARMOR: ONLINE',
  'SYSTEM READY',
] as const;

const TYPE_INTERVAL_MS = 25;
const COMPLETE_DELAY_MS = 300;

export const BootSequence = () => {
  const [bootText, setBootText] = useState('');
  const started = useRef(false);

  useEffect(() => {
    const { dataset } = document.documentElement;
    // サイト内の移動では layout の初期化スクリプトが再実行されない。
    if (dataset.boot === undefined && !started.current) {
      try {
        if (sessionStorage.getItem('seed-booted')) return;
        sessionStorage.setItem('seed-booted', '1');
      } catch {
        return;
      }
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    }
    started.current = true;
    dataset.boot = '';

    function skip(event?: Event) {
      event?.preventDefault();
      event?.stopPropagation();
      delete dataset.boot;
      clearInterval(bootInterval);
      clearTimeout(completeTimer);
      window.removeEventListener('keydown', skip, true);
      window.removeEventListener('click', skip, true);
      window.removeEventListener('pagehide', skip);
    }

    window.addEventListener('keydown', skip, true);
    window.addEventListener('click', skip, true);
    window.addEventListener('pagehide', skip);

    let msgIndex = 0;
    let charIdx = 0;
    let completeTimer: NodeJS.Timeout | undefined;

    const bootInterval = setInterval(() => {
      if (msgIndex < BOOT_MESSAGES.length) {
        if (charIdx <= BOOT_MESSAGES[msgIndex].length) {
          setBootText(BOOT_MESSAGES[msgIndex].substring(0, charIdx));
          charIdx++;
        } else {
          msgIndex++;
          charIdx = 0;
          if (msgIndex >= BOOT_MESSAGES.length) {
            clearInterval(bootInterval);
            completeTimer = setTimeout(skip, COMPLETE_DELAY_MS);
          }
        }
      }
    }, TYPE_INTERVAL_MS);

    return () => skip();
  }, []);

  return (
    <div className="boot-overlay fixed inset-0 z-[100] hidden items-center justify-center bg-background">
      <div className="text-center">
        <div className="relative mb-8">
          <svg viewBox="0 0 100 100" className="mx-auto h-24 w-24">
            <polygon
              points="50,5 90,27.5 90,72.5 50,95 10,72.5 10,27.5"
              fill="none"
              className="animate-pulse stroke-primary"
              strokeWidth="0.5"
              opacity="0.5"
            />
            <polygon
              points="50,20 75,35 75,65 50,80 25,65 25,35"
              className="fill-primary/5 stroke-primary"
              strokeWidth="0.5"
              opacity="0.8"
            />
            <circle cx="50" cy="50" r="5" className="fill-primary" opacity="0.8">
              <animate attributeName="r" values="3;6;3" dur="2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.5;1;0.5" dur="2s" repeatCount="indefinite" />
            </circle>
          </svg>
        </div>
        <p className="font-mono text-sm tracking-widest text-primary">
          {bootText}
          <span className="animate-pulse">_</span>
        </p>
        <div className="mx-auto mt-4 h-[2px] w-48 overflow-hidden rounded bg-primary/10">
          <div
            className="h-full rounded bg-gradient-to-r from-primary to-secondary"
            style={{
              animation: 'holo-shimmer 1.5s ease-in-out infinite',
              backgroundSize: '200% 100%',
            }}
          />
        </div>
      </div>
    </div>
  );
};
