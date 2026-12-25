import { PostMeta } from '@/components/molecules/PostMeta';
import { TagList } from '@/components/molecules/TagList';
import { blogExcerpt } from '@/lib/blog-excerpt';
import type { BlogPost } from '@/lib/contentful';
import Image from 'next/image';
import Link from 'next/link';

interface BlogCardProps {
  post: BlogPost;
  related?: boolean;
}

export const BlogCard = ({ post, related = false }: BlogCardProps) => {
  const excerpt = !related && blogExcerpt(post.content);

  return (
    <Link
      href={`/blog/${post.id}`}
      className="group grid grid-cols-[1fr_24%] items-center gap-x-[4%] gap-y-3 border-t border-line py-6 md:grid-cols-[7rem_1fr_20%] md:py-8"
    >
      <PostMeta date={post.date} readTime={post.readTime} className="col-span-2 md:col-span-1 md:flex-col md:items-start" />
      <div className="space-y-2">
        {post.tags.length > 0 && <TagList tags={post.tags} size="sm" />}
        <h3 className="text-lg font-semibold group-hover:text-highlight md:text-xl lg:text-2xl">
          {post.title}
        </h3>
        {!related && post.description && <p>{post.description}</p>}
        {excerpt && <p className="line-clamp-3 text-sm leading-relaxed text-subtle">{excerpt}</p>}
      </div>
      {post.image && (
        <div className="relative aspect-square md:aspect-video">
          <Image src={post.image} alt="" fill className="rounded-sm object-cover" />
        </div>
      )}
    </Link>
  );
};
