import { BlogPostContent } from '@/components/molecules/BlogPostContent';
import { BlogPostHeader } from '@/components/molecules/BlogPostHeader';
import { RelatedPosts } from '@/components/molecules/RelatedPosts';
import { PageShell } from '@/components/template/PageShell';
import { getAllPosts, getPostById } from '@/lib/contentful';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({
    id: post.id,
  }));
}

export default async function BlogPost({ params }: { params: { id: string } }) {
  const post = await getPostById(params.id);

  if (!post) {
    notFound();
  }

  const allPosts = await getAllPosts();
  const relatedPosts = allPosts
    .filter((p) => p.id !== post.id)
    .slice(0, 2);

  return (
    <PageShell>
      <div className="pt-8 md:pt-12">
        <BlogPostHeader post={post} />
        <BlogPostContent post={post} />
        <RelatedPosts posts={relatedPosts} />
      </div>
    </PageShell>
  );
}
