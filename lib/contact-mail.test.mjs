import assert from 'node:assert/strict';
import { test } from 'node:test';
import { buildMailBody, buildMailtoUrl } from './contact-mail.ts';

test('4 項目が mailto: の URL から欠けずに戻る', () => {
  const values = {
    name: '山田 太郎 & Co. #1?',
    email: 'taro+work%test@example.com',
    subject: '見積り 100% & 相談? #2 a+b=c',
    message: '1行目 a+b & c?\n2行目 #tag 50%\r\n\n4行目 %0A',
  };
  const url = buildMailtoUrl(values);
  const [address, query] = url.slice('mailto:'.length).split('?');
  // mailto: では + は空白にならないので、URLSearchParams ではなく decodeURIComponent で戻す
  const params = Object.fromEntries(
    query.split('&').map((pair) => pair.split('=').map(decodeURIComponent)),
  );

  assert.equal(new URL(url).protocol, 'mailto:');
  assert.equal(new URL(url).hash, '');
  assert.equal(address, 'yutanishi0812@gmail.com');
  assert.equal(query.split('&').length, 2);
  assert.deepEqual(Object.keys(params), ['subject', 'body']);
  assert.equal(params.subject, values.subject);
  assert.equal(
    params.body,
    'お名前: 山田 太郎 & Co. #1?\r\nメールアドレス: taro+work%test@example.com\r\n\r\n' +
      '1行目 a+b & c?\r\n2行目 #tag 50%\r\n\r\n4行目 %0A',
  );
  assert.ok(!/[+\s]/.test(query));
  assert.ok(buildMailBody(values).endsWith(values.message));
});
