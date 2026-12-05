import test from 'node:test';
import assert from 'node:assert/strict';
import { URL_TTL_MS, clearCache, mergeFeed, readCache, writeCache } from './communityCache';
import type { PostCard } from './cloud/apiClient';

const post = (id: string, url: string, likeCount = 0) => ({ id, images: [{ url }], likeCount }) as unknown as PostCard;

test('o cache é por conta e some ao limpar', () => {
  writeCache('ana', 'friends', [1]);
  assert.deepEqual(readCache('ana', 'friends'), [1]);
  assert.equal(readCache('bia', 'friends'), null);
  writeCache('bia', 'unread', 2);
  assert.equal(readCache('ana', 'friends'), null);
  clearCache();
  assert.equal(readCache('bia', 'unread'), null);
});

test('o link da foto é reaproveitado enquanto vale, e o resto do post é o novo', () => {
  const first = mergeFeed(null, [post('1', 'a?t=1')], null, 0);
  const second = mergeFeed(first, [post('1', 'a?t=2', 3), post('2', 'b?t=1')], 'x', 60_000);
  assert.equal(second.posts[0].images[0].url, 'a?t=1');
  assert.equal(second.posts[0].likeCount, 3);
  assert.equal(second.posts[1].images[0].url, 'b?t=1');
  assert.equal(second.next, 'x');
  const late = mergeFeed(second, [post('1', 'a?t=3')], null, URL_TTL_MS + 1);
  assert.equal(late.posts[0].images[0].url, 'a?t=3');
});
