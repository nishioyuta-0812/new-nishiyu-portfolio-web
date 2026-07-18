"use client";

import { PageHero } from '@/components/molecules/PageHero';
import { Reveal } from '@/components/molecules/Reveal';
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
        label="DATA LOG"
        title="技術ブログ"
        lead="ソフトウェア開発に関する知見、最新技術のトレンド、プロジェクトでの経験などを発信しています。"
      />

      {/* Featured Post */}
      {blogPosts.length > 0 && (
        <section>
          <Reveal>
            <SectionHeader label="FEATURED ENTRY" align="left" className="mb-8" />
            <BlogCard post={blogPosts[0]} variant="featured" />
          </Reveal>
        </section>
      )}

      {/* Recent Posts */}
      <section>
        <Reveal className="mb-10">
          <SectionHeader label="RECENT ENTRIES" align="left" />
        </Reveal>

        {blogPosts.length > 1 ? (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.slice(1).map((post, index) => (
              <Reveal key={post.id} delay={index * 150}>
                <BlogCard post={post} />
              </Reveal>
            ))}
          </div>
        ) : blogPosts.length === 0 ? (
          <Reveal>
            <div className="py-16 text-center">
              <p className="font-mono text-lg text-muted-foreground/70">
                NO DATA ENTRIES FOUND
              </p>
              <p className="mt-2 text-sm text-muted-foreground/70">
                ブログ記事を準備中です。しばらくお待ちください。
              </p>
            </div>
          </Reveal>
        ) : (
          <Reveal>
            <div className="py-16 text-center">
              <p className="text-lg text-muted-foreground/70">
                他の記事も準備中です。しばらくお待ちください。
              </p>
            </div>
          </Reveal>
        )}
      </section>
    </PageShell>
  );
}
