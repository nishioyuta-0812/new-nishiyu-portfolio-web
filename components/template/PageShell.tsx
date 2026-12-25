import { cn } from '@/lib/utils';

interface PageShellProps {
  children: React.ReactNode;
  className?: string;
}

export const PageShell = ({ children, className }: PageShellProps) => (
  <div className={cn('orbital-width flex flex-col gap-10 py-10 antialiased [overflow-wrap:anywhere] md:gap-16 md:py-16', className)}>
    {children}
  </div>
);
