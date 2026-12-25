import { ArrowUp } from 'lucide-react';

const SOCIAL_LINKS = [
  { href: 'https://github.com/nishioyuta-0812', label: 'GitHub' },
  { href: 'https://x.com/yutakun_27', label: 'X' },
  { href: 'mailto:yutanishi0812@gmail.com', label: 'Email' },
] as const;

export const Footer = () => (
  <footer className="orbital-width antialiased flex flex-col-reverse gap-4 border-t border-line py-8 md:flex-row md:items-center md:justify-between">
    <small className="text-xs text-subtle">© {new Date().getFullYear()} Yuta Nishio</small>
    <div className="flex flex-wrap items-center gap-x-4 text-sm sm:gap-x-7">
      {SOCIAL_LINKS.map(({ href, label }) => (
        <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="py-2 hover:text-highlight">
          {label}
        </a>
      ))}
      <a href="#top" className="flex items-center gap-1 py-2 hover:text-highlight">
        ページ上部へ <ArrowUp size={14} aria-hidden />
      </a>
    </div>
  </footer>
);
