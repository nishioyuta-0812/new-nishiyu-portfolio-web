'use client';

import { HudCorners } from '@/components/atoms/HudCorners';
import { TagChip } from '@/components/atoms/TagChip';
import { BlogPost } from '@/lib/contentful';
import { Calendar, Clock } from 'lucide-react';
import Image from 'next/image';

interface BlogPostHeaderProps {
  post: BlogPost;
}

export const BlogPostHeader = ({ post }: BlogPostHeaderProps) => {
  return (
    <>
      {/* Article Header */}
      <header className="mb-12 text-center">
        <div className="mb-6 flex flex-wrap justify-center gap-2">
          {post.tags.map((tag) => (
            <TagChip key={tag} label={tag} className="px-3 py-1 text-xs" />
          ))}
        </div>
        <h1 className="font-jp mb-6 text-[length:var(--text-h1)] font-bold tracking-wide text-foreground">
          {post.title}
        </h1>
        <p className="mx-auto mb-6 max-w-[42rem] text-xl leading-relaxed text-muted-foreground">
          {post.description}
        </p>
        <div className="flex items-center justify-center gap-6">
          <div className="flex items-center gap-2 text-sm text-muted-foreground/70">
            <Calendar className="h-4 w-4" />
            <time dateTime={post.date} className="font-mono text-xs">
              {new Date(post.date).toLocaleDateString('ja-JP')}
            </time>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground/70">
            <Clock className="h-4 w-4" />
            <span className="font-mono text-xs">{post.readTime}</span>
          </div>
        </div>
      </header>

      {/* Main Image */}
      <div className="group relative mb-12 aspect-[21/9] overflow-hidden rounded-sm border border-primary/10">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-primary/[0.02]" />
        <HudCorners size="lg" hoverAccent={false} />
      </div>
    </>
  );
};
