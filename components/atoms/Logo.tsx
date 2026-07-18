"use client";

import { useState } from 'react';

const BLUE = 'hsl(210 100% 56%)';
const GOLD = 'hsl(44 80% 55%)';

export const Logo = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group relative flex cursor-pointer items-center"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* SEED-style hexagonal logo */}
      <div className="relative h-10 w-10">
        {/* Outer hexagon frame */}
        <svg
          viewBox="0 0 40 40"
          className={`absolute inset-0 h-full w-full transition-all duration-700 ${
            isHovered ? 'rotate-[30deg] scale-110' : 'rotate-0 scale-100'
          }`}
        >
          <polygon
            points="20,2 36,11 36,29 20,38 4,29 4,11"
            fill="none"
            stroke={isHovered ? GOLD : BLUE}
            strokeWidth="1"
            opacity={isHovered ? 0.8 : 0.5}
            className="transition-all duration-500"
          />
        </svg>

        {/* Inner diamond */}
        <svg
          viewBox="0 0 40 40"
          className={`absolute inset-0 h-full w-full transition-all duration-500 ${
            isHovered ? 'rotate-45 scale-90' : 'rotate-0 scale-100'
          }`}
        >
          <polygon
            points="20,8 32,20 20,32 8,20"
            fill={isHovered ? 'hsl(44 80% 55% / 0.15)' : 'hsl(210 100% 56% / 0.1)'}
            stroke={isHovered ? GOLD : BLUE}
            strokeWidth="0.5"
            opacity="0.8"
            className="transition-all duration-500"
          />
        </svg>

        {/* Center dot - SEED eye */}
        <div
          className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-500 ${
            isHovered
              ? 'h-3 w-3 bg-secondary shadow-[0_0_15px_hsl(var(--secondary)/0.8)]'
              : 'h-2 w-2 bg-primary shadow-[0_0_10px_hsl(var(--primary)/0.6)]'
          }`}
        />
      </div>
    </div>
  );
};
