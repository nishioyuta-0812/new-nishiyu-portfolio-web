'use client';

import { useEffect, useState } from 'react';

/** タイピング演出の速度(検証済みの原実装値) */
const TYPE_MS = 80;
const DELETE_MS = 50;
const PAUSE_BEFORE_DELETE_MS = 1200;
const PAUSE_BEFORE_TYPE_MS = 500;

interface TypingTitleProps {
  titles: readonly string[];
  isActive: boolean;
}

export const TypingTitle = ({ titles, isActive }: TypingTitleProps) => {
  const [currentTitle, setCurrentTitle] = useState('');
  const [titleIndex, setTitleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!isActive) return;
    const title = titles[titleIndex];

    let delay: number;
    if (!isDeleting && charIndex >= title.length) {
      delay = PAUSE_BEFORE_DELETE_MS;
    } else if (isDeleting && charIndex <= 0) {
      delay = PAUSE_BEFORE_TYPE_MS;
    } else {
      delay = isDeleting ? DELETE_MS : TYPE_MS;
    }

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (charIndex < title.length) {
          setCurrentTitle(title.substring(0, charIndex + 1));
          setCharIndex(charIndex + 1);
        } else {
          setIsDeleting(true);
        }
      } else {
        if (charIndex > 0) {
          setCurrentTitle(title.substring(0, charIndex - 1));
          setCharIndex(charIndex - 1);
        } else {
          setIsDeleting(false);
          setTitleIndex((titleIndex + 1) % titles.length);
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, titleIndex, titles, isActive]);

  return (
    <div className="flex min-h-[2.5rem] items-center justify-center gap-2 text-xl font-medium md:text-2xl">
      <span className="font-mono text-xs text-secondary/50">&gt;</span>
      <span className="font-bold tracking-wide text-primary">{currentTitle}</span>
      <span className="ml-1 inline-block h-6 w-0.5 bg-primary animate-[cursor-blink_1s_step-end_infinite]" />
    </div>
  );
};
