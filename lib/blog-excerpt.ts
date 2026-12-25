import type { Content, Root } from 'mdast';
import { fromMarkdown } from 'mdast-util-from-markdown';

function plainText(node: Root | Content): string {
  if (node.type === 'text' || node.type === 'inlineCode' || node.type === 'code') {
    return node.value.replace(/(?:https?:)?\/\/[^\s。、！？]+/gi, '');
  }
  if (node.type === 'break') return ' ';
  if (!('children' in node)) return '';

  const block = ['root', 'list', 'listItem', 'blockquote'].includes(node.type);
  return node.children.map(plainText).join(block ? ' ' : '');
}

export const blogExcerpt = (content: string) =>
  plainText(fromMarkdown(content)).replace(/\s+/g, ' ').trim();
