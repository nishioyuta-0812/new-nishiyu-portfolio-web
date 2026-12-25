'use client';

import type { BlogPost } from '@/lib/contentful';
import ReactMarkdown from 'react-markdown';

interface BlogPostContentProps {
  post: BlogPost;
}

export const BlogPostContent = ({ post }: BlogPostContentProps) => (
  <article className="prose prose-invert max-w-none border-t border-line pt-8 leading-loose text-subtle prose-headings:text-foreground prose-a:text-highlight prose-strong:text-foreground prose-code:text-foreground prose-pre:overflow-x-auto prose-pre:bg-card prose-img:mx-auto">
    <ReactMarkdown
      components={{
        h1: 'h2',
        pre: ({ children }) => (
          <pre tabIndex={0} className="focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-secondary">
            {children}
          </pre>
        ),
      }}
    >
      {post.content}
    </ReactMarkdown>
  </article>
);
