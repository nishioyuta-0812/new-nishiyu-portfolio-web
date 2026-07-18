import { cn } from '@/lib/utils';

interface TagChipProps {
  label: string;
  className?: string;
}

export const TagChip = ({ label, className }: TagChipProps) => {
  return (
    <span
      className={cn(
        'rounded-sm border border-primary/10 bg-primary/5 px-2 py-0.5 font-mono text-[11px] text-primary/60',
        className
      )}
    >
      {label}
    </span>
  );
};
