import { PageHero } from '@/components/molecules/PageHero';
import { SectionHeader } from '@/components/molecules/SectionHeader';
import { BlogCard } from '@/components/organisms/BlogCard';
import { PageShell } from '@/components/template/PageShell';
import { BlogPost } from '@/lib/contentful';

interface BlogPageLayoutProps {
  blogPosts: BlogPost[];
}

export default function BlogPageLayout({ blogPosts }: BlogPageLayoutProps) {
  return (
    <PageShell>
      <PageHero
        titleEn="Blog"
        title="技術ブログ"
        lead="ソフトウェア開発に関する知見、最新技術のトレンド、プロジェクトでの経験などを発信しています。"
      />

      {blogPosts.length > 0 && (
        <section>
          <SectionHeader title="注目の記事" className="mb-6" />
          <BlogCard post={blogPosts[0]} />
        </section>
      )}

      <section>
        <SectionHeader title="最近の記事" className="mb-6" />
        {blogPosts.slice(1).map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
        {blogPosts.length <= 1 && (
          <p className="text-subtle">
            {blogPosts.length ? '他の記事も準備中です。しばらくお待ちください。' : 'ブログ記事を準備中です。しばらくお待ちください。'}
          </p>
        )}
      </section>
    </PageShell>
  );
}
