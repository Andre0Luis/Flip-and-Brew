import test from 'node:test';
import assert from 'node:assert/strict';
import { appStorage } from '@/store/storage';
import { MAX_COMMENT_LISTS, URL_TTL_MS, appendFeed, clearCache, flushCache, mergeFeed, readCache, writeCache } from './communityCache';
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

test('várias mudanças viram uma gravação só, e sair da conta cancela a que esperava', () => {
  const real = appStorage.setItem;
  const saved: string[] = [];
  appStorage.setItem = (_k, v) => void saved.push(v);
  try {
    writeCache('ana', 'friends', [1]);
    writeCache('ana', 'incoming', [2]);
    writeCache('ana', 'friends', [3]);
    assert.equal(saved.length, 0);
    flushCache();
    assert.deepEqual(saved.map((v) => JSON.parse(v)), [{ uid: 'ana', values: { incoming: [2], friends: [3] } }]);
    writeCache('ana', 'friends', [4]);
    clearCache();
    flushCache();
    assert.equal(saved.length, 1);
  } finally {
    appStorage.setItem = real;
  }
});

test('só os comentários dos últimos posts abertos ficam guardados', () => {
  writeCache('ana', 'feed', 'f');
  for (let i = 0; i <= MAX_COMMENT_LISTS; i++) writeCache('ana', `comments-${i}`, [i]);
  assert.equal(readCache('ana', 'comments-0'), null);
  assert.deepEqual(readCache('ana', 'comments-1'), [1]);
  assert.equal(readCache('ana', 'feed'), 'f');
  clearCache();
});

test('post sem mudança continua sendo o mesmo objeto', () => {
  const first = mergeFeed(null, [post('1', 'a?t=1'), post('2', 'b?t=1')], null, 0);
  const second = mergeFeed(first, [post('1', 'a?t=2'), post('2', 'b?t=2', 1)], null, 1000);
  assert.equal(second.posts[0], first.posts[0]);
  assert.notEqual(second.posts[1], first.posts[1]);
});

test('recarregar mantém as páginas seguintes, menos com buraco, foto vencida ou amizade desfeita', () => {
  const page1 = mergeFeed(null, [post('4', 'd'), post('3', 'c')], 'c3', 0);
  const all = appendFeed(page1, 'c3', [post('3', 'c'), post('2', 'b'), post('1', 'a')], 'c1', 0);
  const ids = (f: { posts: PostCard[] }) => f.posts.map((p) => p.id).join('');
  assert.equal(ids(all), '4321');
  assert.equal(all.next, 'c1');

  const again = mergeFeed(all, [post('5', 'e'), post('4', 'd')], 'c4', 1000);
  assert.equal(ids(again), '54321');
  assert.equal(again.next, 'c1');
  assert.equal(again.urlsAt['1'], 0);

  assert.equal(ids(mergeFeed(all, [post('9', 'x'), post('8', 'y')], 'c8', 1000)), '98');
  const late = mergeFeed(all, [post('4', 'd'), post('3', 'c')], 'c3', URL_TTL_MS + 1);
  assert.equal(ids(late), '43');
  assert.equal(late.next, 'c3');
  assert.equal(ids(mergeFeed(all, [post('4', 'd'), post('3', 'c')], 'c3', 1000, false)), '43');
});

test('página que chega depois de a lista mudar é ignorada', () => {
  const f = mergeFeed(null, [post('2', 'b')], 'c2', 0);
  assert.equal(appendFeed(f, 'antigo', [post('1', 'a')], null, 0), f);
});
