import { cn } from '@/lib/utils';

interface TagChipProps {
  label: string;
  className?: string;
}

export const TagChip = ({ label, className }: TagChipProps) => {
  return (
    <span
      className={cn(
        'font-mono text-[13px] text-highlight',
        className
      )}
    >
      {label}
    </span>
  );
};
