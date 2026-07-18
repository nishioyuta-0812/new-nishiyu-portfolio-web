'use client';

import { TagChip } from '@/components/atoms/TagChip';
import { HudCard } from '@/components/molecules/HudCard';
import { SectionHeader } from '@/components/molecules/SectionHeader';
import { BlogPost } from '@/lib/contentful';
import Image from 'next/image';
import Link from 'next/link';

interface RelatedPostsProps {
  posts: BlogPost[];
}

export const RelatedPosts = ({ posts }: RelatedPostsProps) => {
  return (
    <section>
      <SectionHeader label="RELATED ENTRIES" align="left" className="mb-8" />
      <div className="grid gap-8 md:grid-cols-2">
        {posts.map((post) => (
          <Link key={post.id} href={`/blog/${post.id}`} className="block h-full">
            <HudCard cornerSize="sm" className="h-full p-0">
              <div className="grid grid-cols-3 gap-4">
                <div className="relative h-full min-h-[120px]">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-primary/[0.03]" />
                </div>
                <div className="col-span-2 p-4">
                  <div className="mb-2 flex flex-wrap gap-1">
                    {post.tags.map((tag) => (
                      <TagChip key={tag} label={tag} className="text-[10px]" />
                    ))}
                  </div>
                  <h3 className="font-jp line-clamp-2 text-lg font-semibold text-foreground/90">
                    {post.title}
                  </h3>
                  <div className="mt-2 flex items-center gap-4 font-mono text-xs text-muted-foreground/70">
                    <time dateTime={post.date}>
                      {new Date(post.date).toLocaleDateString('ja-JP')}
                    </time>
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </div>
            </HudCard>
          </Link>
        ))}
      </div>
    </section>
  );
};
