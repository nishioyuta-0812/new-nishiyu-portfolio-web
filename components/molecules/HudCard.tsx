import { HudCorners } from '@/components/atoms/HudCorners';
import { cn } from '@/lib/utils';

interface HudCardProps {
  children: React.ReactNode;
  cornerSize?: 'sm' | 'md' | 'lg';
  hover?: boolean;
  className?: string;
}

export const HudCard = ({
  children,
  cornerSize = 'md',
  hover = true,
  className,
}: HudCardProps) => {
  return (
    <div
      className={cn(
        'group relative overflow-hidden rounded-lg border border-primary/10 bg-card/60 backdrop-blur-sm transition-all duration-300',
        hover && 'hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-glow-sm',
        className
      )}
    >
      <HudCorners size={cornerSize} />
      {children}
    </div>
  );
};
