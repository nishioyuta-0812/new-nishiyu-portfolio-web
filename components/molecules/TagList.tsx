import { TagChip } from '@/components/atoms/TagChip';

interface TagListProps {
  tags: readonly string[];
  size?: 'sm' | 'md';
}

export const TagList = ({ tags, size = 'md' }: TagListProps) => {
  return (
    <div className="flex flex-wrap gap-x-4 gap-y-1">
      {tags.map((tag) => (
        <TagChip key={tag} label={tag} className={size === 'md' ? 'px-3' : undefined} />
      ))}
    </div>
  );
};
