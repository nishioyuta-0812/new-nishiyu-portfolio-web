import { HudCard } from '@/components/molecules/HudCard';
import { TagList } from '@/components/molecules/TagList';
import { Briefcase, GraduationCap } from 'lucide-react';

interface ExperienceCardProps {
  type: 'work' | 'education';
  title: string;
  organization: string;
  period: string;
  description: string;
  tags?: readonly string[];
}

export const ExperienceCard = ({
  type,
  title,
  organization,
  period,
  description,
  tags = [],
}: ExperienceCardProps) => {
  const Icon = type === 'work' ? Briefcase : GraduationCap;

  return (
    <HudCard className="p-6">
      <div className="flex items-center gap-3">
        <div className="rounded border border-primary/20 bg-primary/5 p-2 transition-all duration-300 group-hover:border-primary/30 group-hover:bg-primary/10">
          <Icon className="h-4 w-4 text-primary/70 transition-colors duration-300 group-hover:text-primary" />
        </div>
        <div className="flex-1">
          <h3 className="font-jp text-lg font-semibold text-foreground/90">{title}</h3>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground/80">
            <span>{organization}</span>
            <span className="text-secondary/40">|</span>
            <span className="font-mono text-xs text-secondary/50">{period}</span>
          </div>
        </div>
      </div>
      <p className="mb-3 mt-4 text-sm leading-relaxed text-muted-foreground">{description}</p>
      {tags.length > 0 && <TagList tags={tags} size="sm" />}
    </HudCard>
  );
};
