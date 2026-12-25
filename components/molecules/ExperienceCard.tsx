import { TagList } from '@/components/molecules/TagList';

interface ExperienceCardProps {
  title: string;
  organization: string;
  period: string;
  description: string;
  tags?: readonly string[];
}

export const ExperienceCard = ({
  title,
  organization,
  period,
  description,
  tags = [],
}: ExperienceCardProps) => (
  <li className="relative border-l border-line pb-10 pl-6 last:border-transparent last:pb-0 md:pl-8">
    <span aria-hidden className="absolute -left-1 top-1.5 h-2 w-2 rounded-full bg-primary ring-4 ring-background" />
    <p className="font-mono text-sm text-highlight">{period}</p>
    <h3 className="mt-2 text-lg font-semibold md:text-xl">{title}</h3>
    <p className="mt-1 font-medium">{organization}</p>
    <p className="my-4 text-sm leading-loose text-subtle md:text-base">{description}</p>
    {tags.length > 0 && <TagList tags={tags} size="sm" />}
  </li>
);
