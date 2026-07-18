import { HudCard } from '@/components/molecules/HudCard';
import { LucideIcon } from 'lucide-react';

interface ContactInfoCardProps {
  icon: LucideIcon;
  title: string;
  code?: string;
  children: React.ReactNode;
}

export const ContactInfoCard = ({ icon: Icon, title, code, children }: ContactInfoCardProps) => {
  return (
    <HudCard cornerSize="sm" className="h-full p-6">
      <div className="flex items-center gap-3">
        <div className="rounded border border-primary/20 bg-primary/5 p-2 transition-all duration-300 group-hover:border-primary/30 group-hover:bg-primary/10">
          <Icon className="h-4 w-4 text-primary/70 transition-colors duration-300 group-hover:text-primary" />
        </div>
        <h3 className="font-jp flex-1 text-lg font-semibold text-foreground/90">{title}</h3>
        {code && <span className="font-mono text-[10px] text-secondary/50">{code}</span>}
      </div>
      <div className="mt-4 text-sm">{children}</div>
    </HudCard>
  );
};
