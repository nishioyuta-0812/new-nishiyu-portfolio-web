import { HudCard } from '@/components/molecules/HudCard';
import { PostMeta } from '@/components/molecules/PostMeta';
import { TagList } from '@/components/molecules/TagList';
import { BlogPost } from '@/lib/contentful';
import Image from 'next/image';
import Link from 'next/link';

interface BlogCardProps {
  post: BlogPost;
  variant?: 'default' | 'featured';
}

export const BlogCard = ({ post, variant = 'default' }: BlogCardProps) => {
  if (variant === 'featured') {
    return (
      <Link href={`/blog/${post.id}`} className="block">
        <HudCard cornerSize="lg" className="p-0">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="relative h-64 min-h-[250px] md:h-full">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 hidden bg-gradient-to-r from-transparent to-background/90 md:block" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent md:hidden" />
              <div className="absolute inset-0 bg-primary/[0.02]" />
              <div className="absolute left-3 top-3 rounded-sm border border-primary/20 bg-card/80 px-2 py-0.5">
                <span className="font-mono text-[10px] tracking-[0.25em] text-secondary/60">FEATURED</span>
              </div>
            </div>
            <div className="p-6 md:p-8">
              <TagList tags={post.tags} />
              <h3 className="font-jp mb-2 mt-3 text-2xl font-semibold text-foreground/90 md:text-3xl">
                {post.title}
              </h3>
              <p className="text-base text-muted-foreground">{post.description}</p>
              <p className="mt-6 line-clamp-5 text-sm text-muted-foreground/70">
                {post.content}
              </p>
              <PostMeta date={post.date} readTime={post.readTime} className="mt-6" />
            </div>
          </div>
        </HudCard>
      </Link>
    );
  }

  return (
    <Link href={`/blog/${post.id}`} className="block h-full">
      <HudCard cornerSize="sm" className="h-full p-0">
        <div className="relative h-48">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-primary/[0.03]" />
        </div>
        <div className="p-6">
          <TagList tags={post.tags} size="sm" />
          <h3 className="font-jp mt-3 text-xl font-semibold text-foreground/90">{post.title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{post.description}</p>
          {post.content && (
            <p className="mt-4 line-clamp-3 text-sm text-muted-foreground/70">
              {post.content}
            </p>
          )}
          <PostMeta date={post.date} readTime={post.readTime} className="mt-6" />
        </div>
      </HudCard>
    </Link>
  );
};
