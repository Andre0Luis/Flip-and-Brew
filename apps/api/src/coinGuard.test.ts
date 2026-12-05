import { test } from 'node:test';
import assert from 'node:assert/strict';
import { and, eq } from 'drizzle-orm';
import { ALLOWANCE, MAX_COINS, MAX_COINS_PER_MIN, checkCoins, coinsOf } from './lib/coinGuard.js';
import { auditLog } from './db/schema.js';
import { testApp } from './test/helpers.js';

const NOW = 1_800_000_000_000;
const MIN = 60_000;

test('sem moedas no documento não há o que conferir', () => {
  assert.deepEqual(checkCoins({ next: undefined, nextAt: NOW, prev: null, now: NOW }), { ok: true, suspect: false, delta: 0 });
});

test('valores impossíveis são recusados', () => {
  for (const bad of [-1, 1.5, Number.NaN, MAX_COINS + 1, Infinity]) assert.equal(checkCoins({ next: bad, nextAt: NOW, prev: null, now: NOW }).ok, false, String(bad));
  assert.equal(coinsOf({ coins: '100' }) !== undefined && Number.isNaN(coinsOf({ coins: '100' })), true);
});

test('ganho normal entre dois backups passa', () => {
  const r = checkCoins({ next: 600, nextAt: NOW, prev: { coins: 100, at: NOW - 120 * MIN }, now: NOW });
  assert.deepEqual(r, { ok: true, suspect: false, delta: 500 });
});

test('gastar nunca é suspeito', () => {
  assert.equal(checkCoins({ next: 0, nextAt: NOW, prev: { coins: 90_000, at: NOW - MIN }, now: NOW }).ok, true);
  const r = checkCoins({ next: 0, nextAt: NOW, prev: { coins: 90_000, at: NOW - MIN }, now: NOW });
  assert.equal(r.ok && r.suspect, false);
});

test('um pacote de moedas comprado de verdade cabe na folga', () => {
  const r = checkCoins({ next: 100 + 10_000, nextAt: NOW, prev: { coins: 100, at: NOW - 5 * MIN }, now: NOW });
  assert.equal(r.ok && r.suspect, false);
});

test('salto enorme em poucos minutos é suspeito e informa o limite', () => {
  const r = checkCoins({ next: 5_000_000, nextAt: NOW, prev: { coins: 100, at: NOW - 10 * MIN }, now: NOW });
  assert.ok(r.ok && r.suspect && r.why === 'jump');
  if (r.ok && r.suspect) assert.equal(r.limit, 10 * MAX_COINS_PER_MIN + ALLOWANCE);
});

test('o limite cresce com o tempo entre os backups', () => {
  const dia = checkCoins({ next: 20_000, nextAt: NOW, prev: { coins: 0, at: NOW - 1440 * MIN }, now: NOW });
  assert.equal(dia.ok && dia.suspect, false);
  const nada = checkCoins({ next: 50_000, nextAt: NOW, prev: { coins: 0, at: NOW - MIN }, now: NOW });
  assert.equal(nada.ok && nada.suspect, true);
});

test('relógio do aparelho muito adiantado é suspeito', () => {
  const r = checkCoins({ next: 100, nextAt: NOW + 60 * MIN, prev: { coins: 100, at: NOW - MIN }, now: NOW });
  assert.ok(r.ok && r.suspect && r.why === 'clock');
});

test('primeiro backup com saldo altíssimo é suspeito; o comum não', () => {
  const alto = checkCoins({ next: ALLOWANCE + 1, nextAt: NOW, prev: null, now: NOW });
  assert.ok(alto.ok && alto.suspect && alto.why === 'first');
  const comum = checkCoins({ next: 4_000, nextAt: NOW, prev: null, now: NOW });
  assert.equal(comum.ok && comum.suspect, false);
});

test('API: salto suspeito é aceito, deixa rastro na auditoria, e valor inválido é recusado', async () => {
  const t = await testApp();
  const u = await t.member();
  const put = (updatedAt: number, coins: unknown) => t.call('/v1/me/snapshot', { token: u.token, method: 'PUT', body: { v: 1, updatedAt, data: { coins } } });
  const now = Date.now();
  assert.equal((await put(now - 10 * MIN, 100)).status, 200);
  assert.equal((await put(now - 9 * MIN, 400)).status, 200);
  const noRows = await t.handle.db.select().from(auditLog).where(and(eq(auditLog.action, 'snapshot.coins_suspect'), eq(auditLog.target, u.id)));
  assert.equal(noRows.length, 0);

  const big = await put(now - 8 * MIN, 9_000_000);
  assert.equal(big.status, 200); // a etapa 1 não bloqueia, só registra
  const rows = await t.handle.db.select().from(auditLog).where(and(eq(auditLog.action, 'snapshot.coins_suspect'), eq(auditLog.target, u.id)));
  assert.equal(rows.length, 1);
  assert.equal((rows[0].meta as { why: string }).why, 'jump');

  for (const bad of [-5, 2.5, 'cem', MAX_COINS + 1]) {
    const r = await put(now - 7 * MIN, bad);
    assert.equal(r.status, 400, String(bad));
    assert.equal(r.body.error.code, 'invalid_coins');
  }
  await t.close();
});
