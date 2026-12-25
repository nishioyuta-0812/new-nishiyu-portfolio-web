'use client';

declare global {
  interface Window {
    startSeedBoot?: () => AbortController | undefined;
  }
}

const BOOT_MESSAGES = [
  'INITIALIZING SEED OS v2.0...',
  'LOADING PILOT DATA...',
  'PHASE SHIFT ARMOR: ONLINE',
  'SYSTEM READY',
] as const;

const TYPE_INTERVAL_MS = 25;
const COMPLETE_DELAY_MS = 300;

// サイト内の初回遷移でも、描画前に起動画面を有効にする。
function showBootText(node: HTMLSpanElement | null) {
  const boot = window.startSeedBoot?.();
  if (!boot || boot.signal.aborted) return;
  if (!node) {
    boot.abort();
    return;
  }

  let message = 0;
  let length = 0;
  let completeTimer: number;
  const interval = window.setInterval(() => {
    const text = BOOT_MESSAGES[message];
    if (length <= text.length) {
      node.textContent = text.slice(0, length++);
    } else {
      message++;
      length = 0;
      if (message === BOOT_MESSAGES.length) {
        clearInterval(interval);
        completeTimer = window.setTimeout(() => boot.abort(), COMPLETE_DELAY_MS);
      }
    }
  }, TYPE_INTERVAL_MS);

  boot.signal.addEventListener('abort', () => {
    clearInterval(interval);
    clearTimeout(completeTimer);
  }, { once: true });
}

export const BootSequence = () => {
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
          <span ref={showBootText} />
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
