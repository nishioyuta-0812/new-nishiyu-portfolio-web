import { PostMeta } from '@/components/molecules/PostMeta';
import { TagList } from '@/components/molecules/TagList';
import type { BlogPost } from '@/lib/contentful';
import Image from 'next/image';

interface BlogPostHeaderProps {
  post: BlogPost;
}

export const BlogPostHeader = ({ post }: BlogPostHeaderProps) => (
  <header className="space-y-5">
    <PostMeta date={post.date} readTime={post.readTime} />
    <h1 className="text-3xl font-bold leading-snug [text-wrap:balance] [word-break:auto-phrase] md:text-4xl md:leading-snug">{post.title}</h1>
    {post.tags.length > 0 && <TagList tags={post.tags} size="sm" />}
    {post.description && <p className="leading-loose text-subtle">{post.description}</p>}
    {post.image && (
      <div className="relative aspect-[21/9] max-h-[32vh]">
        <Image src={post.image} alt="" fill className="object-contain" priority />
      </div>
    )}
  </header>
);
