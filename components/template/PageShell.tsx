import { cn } from '@/lib/utils';

interface PageShellProps {
  children: React.ReactNode;
  className?: string;
}

export const PageShell = ({ children, className }: PageShellProps) => {
  return (
    <div className={cn('relative overflow-hidden bg-background', className)}>
      <div className="pointer-events-none fixed inset-0 bg-hud-grid opacity-[0.02]" />
      <div className="pointer-events-none fixed inset-0 bg-noise opacity-[0.03]" />
      <div className="pointer-events-none fixed inset-x-0 top-0 h-[50vh] bg-top-vignette" />
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-section px-4 py-8 sm:px-6 md:py-16 lg:px-8">
        {children}
      </div>
    </div>
  );
};
