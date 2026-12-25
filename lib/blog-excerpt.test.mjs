import assert from 'node:assert/strict';
import { test } from 'node:test';
import { blogExcerpt } from './blog-excerpt.ts';

test('見出し、強調、リンクの文言を残し、画像と URL は出さない', () => {
  const source = [
    '# 見出し',
    '- *__強調__*と[リンク](https://example.com/a(b))',
    '![画像](//images.example.com/a.jpg)',
    '<https://example.com> https://example.com/path',
  ].join('\n');
  assert.equal(blogExcerpt(source), '見出し 強調とリンク');
});

test('コードの囲みを外し、説明文とインラインコードを残す', () => {
  const source = '前の`単語`  \n次の行\n\n```text\n説明文\n```\n~~~\n例\n~~~';
  assert.equal(blogExcerpt(source), '前の単語 次の行 説明文 例');
});

test('画像とリンク先だけなら空文字を返す', () => {
  assert.equal(blogExcerpt('[![画像][id]](/path)\n\n[id]: /image.jpg'), '');
  assert.equal(blogExcerpt(''), '');
});

test('URL の直後に続く日本語を残す', () => {
  assert.equal(
    blogExcerpt('詳細はhttps://example.com/aを参照してください。次の文。'),
    '詳細はを参照してください。次の文。',
  );
});

test('URL の後の全角括弧を残す', () => {
  assert.equal(blogExcerpt('https://example.com/a（公式）'), '（公式）');
});

test('インラインコードの日本語コメントを残す', () => {
  assert.equal(blogExcerpt('`//コメント`'), '//コメント');
});

test('入れ子のリストで親子と隣り合う項目を区切る', () => {
  assert.equal(blogExcerpt('- 親\n  - 子1\n  - 子2'), '親 子1 子2');
});

test('引用内の段落を区切る', () => {
  assert.equal(blogExcerpt('> 段落1\n>\n> 段落2'), '段落1 段落2');
});
