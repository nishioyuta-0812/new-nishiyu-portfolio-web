import { cn } from '@/lib/utils';

interface HudCardProps {
  children: React.ReactNode;
  className?: string;
}

export const HudCard = ({ children, className }: HudCardProps) => (
  <div className={cn('group border-t border-line', className)}>
    {children}
  </div>
);
