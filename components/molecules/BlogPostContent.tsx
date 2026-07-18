'use client';

import { BlogPost } from '@/lib/contentful';
import ReactMarkdown from 'react-markdown';

interface BlogPostContentProps {
  post: BlogPost;
}

export const BlogPostContent = ({ post }: BlogPostContentProps) => {
  return (
    <article className="prose prose-invert mx-auto mb-24 prose-headings:text-foreground/90 prose-p:text-muted-foreground prose-a:text-primary prose-strong:text-foreground/80 prose-code:text-secondary/80 prose-pre:border prose-pre:border-primary/10 prose-pre:bg-card">
      <ReactMarkdown>{post.content}</ReactMarkdown>
    </article>
  );
};
