import { cn } from '@/lib/utils';

type HudCornerSize = 'sm' | 'md' | 'lg';

interface HudCornersProps {
  size?: HudCornerSize;
  hoverAccent?: boolean;
}

const SIZE_CLASSES: Record<HudCornerSize, string> = {
  sm: 'w-2 h-2',
  md: 'w-3 h-3',
  lg: 'w-4 h-4',
};

export const HudCorners = ({ size = 'md', hoverAccent = true }: HudCornersProps) => {
  const corner = cn(
    'pointer-events-none absolute',
    SIZE_CLASSES[size],
    'border-primary/20 transition-colors duration-500',
    hoverAccent && 'group-hover:border-secondary/50'
  );

  return (
    <>
      <div className={cn(corner, 'left-0 top-0 border-l border-t')} />
      <div className={cn(corner, 'right-0 top-0 border-r border-t')} />
      <div className={cn(corner, 'bottom-0 left-0 border-b border-l')} />
      <div className={cn(corner, 'bottom-0 right-0 border-b border-r')} />
    </>
  );
};
