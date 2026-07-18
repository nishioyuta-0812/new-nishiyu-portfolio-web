'use client';

import type { SeedPhase } from '@/hooks/use-seed-awakening';

/**
 * SEED覚醒エフェクト(キラ・ヤマト紫)— app/page.tsx から verbatim 移設。
 *
 * 保護対象の挙動:
 * - フェーズタイミング: descend 0 / shatter 1200 / awaken 2200 / power 3800 / settle 4800 / idle 5800ms
 *   (タイマーは hooks/use-seed-awakening.ts が管理)
 * - z-index マップ: veil 30 / vignette 31 / フェーズコンテナ 40 / SEEDテキスト 50。
 *   shatter 内の fixed z-10 フラッシュ層は z-40 コンテナの stacking context 内に
 *   いることに依存しているため、DOMネストを変更しないこと。
 * - シネマ演出のリテラル色はトークン化しない(検疫ゾーン)。
 */

interface SeedAwakeningProps {
  phase: SeedPhase;
}

export const SeedAwakening = ({ phase }: SeedAwakeningProps) => {
  if (phase === 'idle') return null;

  return (
    <>
      {/* Purple veil - darkens screen with purple tint */}
      {(phase === 'descend' || phase === 'shatter' || phase === 'awaken') && (
        <div
          className="fixed inset-0 z-30 pointer-events-none"
          style={{
            background: 'linear-gradient(to bottom, rgba(30, 10, 60, 0.95), rgba(76, 29, 149, 0.85), rgba(30, 10, 60, 0.95))',
            animation: 'screen-purple-veil 4s ease-in-out forwards',
          }}
        />
      )}

      {/* Cinematic vignette - dark edges, bright center focus */}
      {(phase === 'descend' || phase === 'shatter') && (
        <div className="fixed inset-0 z-[31] pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 50% 50% at center, transparent 0%, rgba(10, 5, 30, 0.7) 100%)',
            animation: 'screen-purple-veil 3s ease-in-out forwards',
          }}
        />
      )}

      {/* Phase 1: Descend - Crystalline SEED falls */}
      {phase === 'descend' && (
        <div className="fixed inset-0 z-40 pointer-events-none flex items-center justify-center">
          <div className="relative" style={{ animation: 'seed-descend 1200ms cubic-bezier(0.25, 0.1, 0.25, 1) forwards' }}>
            {/* Trailing glow particles behind the SEED */}
            {[...Array(8)].map((_, i) => (
              <div key={`trail-${i}`} className="absolute left-1/2 -translate-x-1/2 rounded-full"
                style={{
                  width: 4 + i * 2,
                  height: 4 + i * 2,
                  top: -(20 + i * 18),
                  background: `radial-gradient(circle, rgba(233,213,255,${0.6 - i * 0.06}) 0%, rgba(168,85,247,${0.3 - i * 0.03}) 60%, transparent 100%)`,
                  animation: `seed-inner-pulse ${600 + i * 100}ms ease-in-out infinite`,
                  animationDelay: `${i * 80}ms`,
                }}
              />
            ))}
            {/* Vertical light trail beam */}
            <div className="absolute left-1/2 -translate-x-1/2 w-[2px] -top-[120px]"
              style={{
                height: 100,
                background: 'linear-gradient(to bottom, transparent, rgba(168,85,247,0.4), rgba(233,213,255,0.2), transparent)',
                filter: 'blur(1px)',
              }}
            />
            <svg viewBox="0 0 100 160" className="w-24 h-36 md:w-32 md:h-48" style={{ filter: 'drop-shadow(0 0 20px rgba(168, 85, 247, 0.6)) drop-shadow(0 0 40px rgba(168, 85, 247, 0.3))' }}>
              <defs>
                <radialGradient id="seedCrystal" cx="50%" cy="35%" r="65%">
                  <stop offset="0%" stopColor="#f3e8ff" stopOpacity="0.95" />
                  <stop offset="25%" stopColor="#c084fc" stopOpacity="0.9" />
                  <stop offset="50%" stopColor="#a855f7" stopOpacity="0.8" />
                  <stop offset="75%" stopColor="#7c3aed" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#4c1d95" stopOpacity="0.3" />
                </radialGradient>
                <radialGradient id="seedCore" cx="50%" cy="40%" r="30%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#e9d5ff" stopOpacity="0" />
                </radialGradient>
              </defs>
              {/* Outer glow */}
              <ellipse cx="50" cy="70" rx="35" ry="55" fill="rgba(168, 85, 247, 0.15)" />
              {/* Main SEED crystal body - faceted diamond shape */}
              <path d="M50 8 L72 38 L68 85 L50 152 L32 85 L28 38 Z" fill="url(#seedCrystal)" />
              {/* Internal facet lines */}
              <path d="M50 8 L50 152" stroke="#e9d5ff" strokeWidth="0.5" opacity="0.6" />
              <path d="M28 38 L72 38" stroke="#e9d5ff" strokeWidth="0.4" opacity="0.5" />
              <path d="M32 85 L68 85" stroke="#e9d5ff" strokeWidth="0.4" opacity="0.5" />
              <path d="M50 8 L32 85" stroke="#c084fc" strokeWidth="0.3" opacity="0.4" />
              <path d="M50 8 L68 85" stroke="#c084fc" strokeWidth="0.3" opacity="0.4" />
              <path d="M50 152 L28 38" stroke="#c084fc" strokeWidth="0.3" opacity="0.3" />
              <path d="M50 152 L72 38" stroke="#c084fc" strokeWidth="0.3" opacity="0.3" />
              {/* Cross facets */}
              <path d="M28 38 L68 85" stroke="#d8b4fe" strokeWidth="0.2" opacity="0.3" />
              <path d="M72 38 L32 85" stroke="#d8b4fe" strokeWidth="0.2" opacity="0.3" />
              {/* Inner core glow */}
              <ellipse cx="50" cy="60" rx="14" ry="22" fill="url(#seedCore)" style={{ animation: 'seed-inner-pulse 800ms ease-in-out infinite' }} />
              {/* Highlight */}
              <ellipse cx="43" cy="35" rx="5" ry="10" fill="rgba(255,255,255,0.4)" transform="rotate(-15 43 35)" />
            </svg>
          </div>
        </div>
      )}

      {/* Phase 2: Shatter - Starburst, explosion, fragments, flash, screen shake */}
      {phase === 'shatter' && (
        <div className="fixed inset-0 z-40 pointer-events-none flex items-center justify-center">
          {/* Starburst ray field - primary layer (rendered first = behind everything) */}
          <div className="absolute flex items-center justify-center" style={{ width: '250vmax', height: '250vmax' }}>
            <div style={{
              width: '100%',
              height: '100%',
              background: `
                repeating-conic-gradient(from 0deg, transparent 0deg, rgba(74,222,128,0.7) 0.9deg, transparent 1.8deg, transparent 5.5deg),
                repeating-conic-gradient(from 2.5deg, transparent 0deg, rgba(45,212,191,0.5) 0.7deg, transparent 1.4deg, transparent 6.5deg),
                repeating-conic-gradient(from 4deg, transparent 0deg, rgba(168,85,247,0.55) 0.7deg, transparent 1.4deg, transparent 7deg),
                repeating-conic-gradient(from 1.5deg, transparent 0deg, rgba(255,255,255,0.7) 0.5deg, transparent 1deg, transparent 8deg),
                repeating-conic-gradient(from 5.5deg, transparent 0deg, rgba(192,132,252,0.4) 0.6deg, transparent 1.2deg, transparent 9deg)
              `,
              WebkitMaskImage: 'radial-gradient(circle, white 0%, white 3%, white 25%, transparent 65%)',
              maskImage: 'radial-gradient(circle, white 0%, white 3%, white 25%, transparent 65%)',
              animation: 'starburst-expand 1200ms ease-out forwards',
              filter: 'blur(0.8px)',
            }} />
          </div>

          {/* Starburst ray field - secondary layer (offset rotation for density) */}
          <div className="absolute flex items-center justify-center" style={{ width: '220vmax', height: '220vmax' }}>
            <div style={{
              width: '100%',
              height: '100%',
              background: `
                repeating-conic-gradient(from 2deg, transparent 0deg, rgba(74,222,128,0.45) 0.6deg, transparent 1.2deg, transparent 7deg),
                repeating-conic-gradient(from 5deg, transparent 0deg, rgba(232,184,48,0.35) 0.5deg, transparent 1deg, transparent 9deg),
                repeating-conic-gradient(from 0.5deg, transparent 0deg, rgba(255,255,255,0.4) 0.4deg, transparent 0.8deg, transparent 10deg)
              `,
              WebkitMaskImage: 'radial-gradient(circle, white 0%, white 5%, white 20%, transparent 55%)',
              maskImage: 'radial-gradient(circle, white 0%, white 5%, white 20%, transparent 55%)',
              animation: 'starburst-expand 1100ms ease-out 50ms forwards',
              filter: 'blur(1.2px)',
              opacity: 0,
            }} />
          </div>

          {/* Exploding SEED core */}
          <div className="absolute" style={{ animation: 'seed-explode-core 800ms ease-out forwards' }}>
            <svg viewBox="0 0 100 160" className="w-24 h-36 md:w-32 md:h-48">
              <defs>
                <radialGradient id="seedExplode" cx="50%" cy="40%" r="50%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
                  <stop offset="40%" stopColor="#e9d5ff" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
                </radialGradient>
              </defs>
              {/* Crack lines appearing */}
              <path d="M50 30 L42 50 L33 68 L26 85" stroke="#fff" strokeWidth="2" fill="none"
                strokeDasharray="80" style={{ animation: 'seed-crack-draw 300ms ease-out forwards' }} />
              <path d="M50 30 L58 48 L67 65 L74 82" stroke="#fff" strokeWidth="2" fill="none"
                strokeDasharray="80" style={{ animation: 'seed-crack-draw 300ms ease-out 50ms forwards' }} />
              <path d="M38 42 L50 50 L62 45" stroke="#e9d5ff" strokeWidth="1.5" fill="none"
                strokeDasharray="40" style={{ animation: 'seed-crack-draw 250ms ease-out 100ms forwards' }} />
              <path d="M35 70 L50 80 L65 72" stroke="#e9d5ff" strokeWidth="1.5" fill="none"
                strokeDasharray="40" style={{ animation: 'seed-crack-draw 250ms ease-out 150ms forwards' }} />
              {/* Glowing core */}
              <ellipse cx="50" cy="60" rx="25" ry="40" fill="url(#seedExplode)" />
            </svg>
          </div>

          {/* Crystal fragments flying outward (on top of rays) */}
          {[...Array(20)].map((_, i) => {
            const angle = (i / 20) * Math.PI * 2 + (i % 3) * 0.2;
            const dist = 200 + (i % 4) * 100;
            const fragColors = ['#f3e8ff,#a855f7,#7c3aed', '#d1fae5,#4ade80,#059669', '#e0e7ff,#a5b4fc,#6366f1', '#fef3c7,#fbbf24,#d97706', '#f3e8ff,#c084fc,#7c3aed'];
            return (
              <div
                key={`frag-${i}`}
                className="absolute"
                style={{
                  width: 3 + (i % 5) * 3,
                  height: (4 + (i % 5) * 4) * 1.5,
                  background: `linear-gradient(${(i * 47) % 360}deg, ${fragColors[i % fragColors.length]})`,
                  clipPath: 'polygon(50% 0%, 0% 100%, 100% 80%)',
                  animation: `fragment-fly ${600 + (i % 4) * 150}ms ease-out ${(i % 7) * 30}ms forwards`,
                  '--fx': `${Math.cos(angle) * dist}px`,
                  '--fy': `${Math.sin(angle) * dist}px`,
                  '--fr': `${(i % 2 === 0 ? 1 : -1) * (360 + (i % 5) * 180)}deg`,
                } as React.CSSProperties}
              />
            );
          })}

          {/* Warm amber halo around core */}
          <div className="absolute rounded-full" style={{
            width: '30vmin',
            height: '30vmin',
            background: 'radial-gradient(circle, rgba(255,230,150,0.5) 0%, rgba(232,184,48,0.3) 30%, rgba(255,200,100,0.1) 60%, transparent 100%)',
            filter: 'blur(10px)',
            animation: 'core-glow-sustain 1200ms ease-out forwards',
          }} />

          {/* Super bright core glow - sustained brightness */}
          <div className="absolute rounded-full" style={{
            width: '50vmin',
            height: '50vmin',
            background: 'radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(255,255,255,0.95) 12%, rgba(233,213,255,0.6) 30%, rgba(168,85,247,0.25) 50%, transparent 100%)',
            filter: 'blur(6px)',
            animation: 'core-glow-sustain 1200ms ease-out forwards',
          }} />

          {/* Horizontal cinematic flash lines */}
          <div className="absolute w-[200vw] h-[2px] left-[-50vw]"
            style={{
              background: 'linear-gradient(90deg, transparent 0%, rgba(168,85,247,0.8) 30%, rgba(255,255,255,0.9) 50%, rgba(168,85,247,0.8) 70%, transparent 100%)',
              animation: 'horizontal-flash-line 600ms ease-out forwards',
            }} />
          <div className="absolute w-[200vw] h-[1px] left-[-50vw] top-[calc(50%-20px)]"
            style={{
              background: 'linear-gradient(90deg, transparent 0%, rgba(192,132,252,0.5) 40%, rgba(192,132,252,0.5) 60%, transparent 100%)',
              animation: 'horizontal-flash-line 500ms ease-out 100ms forwards',
            }} />
          <div className="absolute w-[200vw] h-[1px] left-[-50vw] top-[calc(50%+20px)]"
            style={{
              background: 'linear-gradient(90deg, transparent 0%, rgba(192,132,252,0.5) 40%, rgba(192,132,252,0.5) 60%, transparent 100%)',
              animation: 'horizontal-flash-line 500ms ease-out 100ms forwards',
            }} />

          {/* Blinding white-purple flash */}
          <div className="fixed inset-0 z-10"
            style={{
              background: 'radial-gradient(circle at center, rgba(255,255,255,1) 0%, rgba(233,213,255,0.9) 30%, rgba(168,85,247,0.6) 60%, rgba(76,29,149,0.3) 100%)',
              animation: 'white-purple-flash 1000ms ease-out forwards',
            }} />

          {/* Screen edge impact flash - purple border glow */}
          <div className="fixed inset-0 z-10 pointer-events-none"
            style={{
              boxShadow: 'inset 0 0 80px rgba(168,85,247,0.8), inset 0 0 160px rgba(124,58,237,0.4), inset 0 0 240px rgba(76,29,149,0.2)',
              animation: 'white-purple-flash 800ms ease-out forwards',
            }} />
        </div>
      )}

      {/* Phase 3: Awaken - Starburst afterglow + Energy shockwaves + SEED text */}
      {phase === 'awaken' && (
        <div className="fixed inset-0 z-40 pointer-events-none flex items-center justify-center">
          {/* Starburst afterglow - fading rays from shatter */}
          <div className="absolute flex items-center justify-center" style={{ width: '200vmax', height: '200vmax' }}>
            <div style={{
              width: '100%',
              height: '100%',
              background: `
                repeating-conic-gradient(from 6deg, transparent 0deg, rgba(168,85,247,0.3) 0.6deg, transparent 1.2deg, transparent 8deg),
                repeating-conic-gradient(from 2deg, transparent 0deg, rgba(255,255,255,0.2) 0.4deg, transparent 0.8deg, transparent 10deg)
              `,
              WebkitMaskImage: 'radial-gradient(circle, transparent 3%, white 8%, white 20%, transparent 55%)',
              maskImage: 'radial-gradient(circle, transparent 3%, white 8%, white 20%, transparent 55%)',
              animation: 'starburst-sustain 1.5s ease-out forwards',
              filter: 'blur(1px)',
            }} />
          </div>

          {/* Multiple energy shockwaves */}
          {[...Array(6)].map((_, i) => (
            <div
              key={`wave-${i}`}
              className="absolute w-32 h-32 rounded-full"
              style={{
                border: `${2 - i * 0.2}px solid rgba(168, 85, 247, ${0.7 - i * 0.08})`,
                animation: `energy-shockwave ${1200 + i * 100}ms ease-out ${i * 200}ms forwards`,
                opacity: 0,
              }}
            />
          ))}

          {/* Purple atmospheric glow */}
          <div className="absolute w-[80vw] h-[80vh] rounded-full"
            style={{
              background: 'radial-gradient(ellipse, rgba(168,85,247,0.15) 0%, rgba(124,58,237,0.05) 50%, transparent 70%)',
              animation: 'purple-afterglow 1.5s ease-out forwards',
            }} />

          {/* SEED text */}
          <div className="absolute z-50" style={{ animation: 'seed-text-reveal 1.5s ease-in-out forwards' }}>
            <p className="font-mono text-lg md:text-2xl font-black tracking-[0.3em]"
              style={{
                color: '#e9d5ff',
                textShadow: '0 0 20px rgba(168,85,247,0.8), 0 0 40px rgba(168,85,247,0.4), 0 0 80px rgba(124,58,237,0.3), 0 0 120px rgba(76,29,149,0.2)',
              }}>
              S E E D
            </p>
          </div>
        </div>
      )}

      {/* Phase 4: Power - Sustained pulsing purple aura */}
      {phase === 'power' && (
        <div className="fixed inset-0 z-30 pointer-events-none flex items-center justify-center">
          {/* Pulsing atmospheric purple */}
          <div className="absolute w-[70vw] h-[70vh] rounded-full"
            style={{
              background: 'radial-gradient(ellipse, rgba(168,85,247,0.12) 0%, rgba(124,58,237,0.04) 50%, transparent 70%)',
              animation: 'purple-afterglow 1s ease-out forwards',
            }} />
          {/* Slow-expanding secondary ring */}
          <div className="absolute w-40 h-40 rounded-full border border-[#a855f7]/20"
            style={{ animation: 'energy-shockwave 1.5s ease-out forwards', opacity: 0 }} />
        </div>
      )}

      {/* Phase 5: Settle */}
      {phase === 'settle' && (
        <div className="fixed inset-0 z-30 pointer-events-none flex items-center justify-center">
          <div className="absolute w-96 h-96 rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(168,85,247,0.1) 0%, transparent 70%)',
              animation: 'purple-afterglow 1s ease-out forwards',
            }} />
        </div>
      )}
    </>
  );
};
