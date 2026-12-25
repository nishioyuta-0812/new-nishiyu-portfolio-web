import { Clock } from 'lucide-react';

interface PostMetaProps {
  date: string;
  readTime: string;
  className?: string;
}

export const PostMeta = ({ date, readTime, className = '' }: PostMetaProps) => (
  <div className={`flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-subtle ${className}`}>
    <time dateTime={date} className="font-mono text-highlight">
      {new Date(date).toLocaleDateString('ja-JP')}
    </time>
    <span className="flex items-center gap-1.5">
      <Clock aria-hidden size={14} />
      {readTime}
    </span>
  </div>
);
