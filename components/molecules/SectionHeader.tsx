import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  label: string;
  title?: string;
  description?: string;
  align?: 'center' | 'left';
  className?: string;
}

export const SectionHeader = ({
  label,
  title,
  description,
  align = 'center',
  className,
}: SectionHeaderProps) => {
  const isCenter = align === 'center';

  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        isCenter && 'items-center text-center',
        className
      )}
    >
      <div className={cn('flex items-center gap-3', isCenter && 'justify-center')}>
        {isCenter && (
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-primary/50" />
        )}
        <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-secondary/60">
          {label}
        </span>
        <span
          className={cn(
            'h-px w-10',
            isCenter
              ? 'bg-gradient-to-l from-transparent to-primary/50'
              : 'bg-gradient-to-r from-primary/50 to-transparent'
          )}
        />
      </div>
      {title && (
        <h2 className="font-jp text-[length:var(--text-h2)] font-bold text-foreground">
          {title}
        </h2>
      )}
      {description && (
        <p
          className={cn(
            'max-w-2xl leading-relaxed text-muted-foreground',
            isCenter && 'mx-auto'
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
};
