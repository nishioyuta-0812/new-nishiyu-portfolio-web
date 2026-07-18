import { cn } from '@/lib/utils';

interface StatusIndicatorProps {
  label: string;
  tone?: 'success' | 'primary';
  className?: string;
}

export const StatusIndicator = ({
  label,
  tone = 'success',
  className,
}: StatusIndicatorProps) => {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <span
        className={cn(
          'h-1.5 w-1.5 rounded-full',
          tone === 'success' ? 'bg-success' : 'bg-primary'
        )}
      />
      <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground/80">
        {label}
      </span>
    </div>
  );
};
