'use client';

import { useEffect, useState } from 'react';

/** 1秒間隔の再レンダリングをこのコンポーネント内に閉じ込める */
export const SystemClock = () => {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () =>
      setTime(new Date().toLocaleTimeString('ja-JP', { hour12: false }));
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-2 rounded border border-primary/15 bg-card/60 px-3 py-1">
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" />
      <time className="font-mono text-xs text-primary/70" aria-label="システム時刻">
        {time}
      </time>
    </div>
  );
};
