import { SectionHeader } from '@/components/molecules/SectionHeader';
import { BlogCard } from '@/components/organisms/BlogCard';
import type { BlogPost } from '@/lib/contentful';

interface RelatedPostsProps {
  posts: BlogPost[];
}

export const RelatedPosts = ({ posts }: RelatedPostsProps) => (
  <section>
    <SectionHeader title="関連記事" className="mb-6" />
    {posts.map((post) => (
      <BlogCard key={post.id} post={post} related />
    ))}
  </section>
);
