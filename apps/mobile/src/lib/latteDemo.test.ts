import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PATTERNS } from './latte';
import { buildDemo, frameAt, sampleAt } from './latteDemo';

test('o tutorial de cada desenho tira boa nota no próprio simulador', () => {
  for (const p of PATTERNS) {
    const d = buildDemo(p);
    assert.ok(d.result.stars >= 2, `${p}: nota ${d.result.score}`);
  }
});

test('o tutorial termina antes de a jarra acabar e com a puxada', () => {
  for (const p of PATTERNS) {
    const d = buildDemo(p);
    assert.ok(d.total < 6000, `${p}: ${d.total} ms`);
    assert.notEqual(d.cut, '', p);
    assert.equal(d.steps[d.steps.length - 1].id, 'pull');
  }
});

test('os passos seguem a ordem do tempo e cobrem todas as amostras', () => {
  for (const p of PATTERNS) {
    const d = buildDemo(p);
    assert.equal(d.stepOf.length, d.samples.length);
    for (let i = 1; i < d.steps.length; i++) assert.ok(d.steps[i].at > d.steps[i - 1].at);
    for (let i = 1; i < d.stepOf.length; i++) assert.ok(d.stepOf[i] >= d.stepOf[i - 1]);
    for (let i = 1; i < d.samples.length; i++) assert.ok(d.samples[i].t > d.samples[i - 1].t);
  }
});

test('o leite só cresce com o tempo', () => {
  const d = buildDemo('heart');
  let prev = -1;
  for (let ms = 0; ms <= d.total + 100; ms += 50) {
    const f = frameAt(d, ms);
    assert.ok(f.milk.length >= prev);
    prev = f.milk.length;
  }
  assert.equal(frameAt(d, d.total).milk, d.milk);
});

test('no começo não há leite; no fim some o bico e aparece o corte', () => {
  const d = buildDemo('tulip');
  const first = frameAt(d, -1);
  assert.equal(first.milk, '');
  assert.equal(first.done, false);
  const mid = frameAt(d, d.total / 2);
  assert.ok(mid.spout);
  assert.equal(mid.cut, '');
  const end = frameAt(d, d.total);
  assert.equal(end.done, true);
  assert.equal(end.spout, null);
  assert.equal(end.cut, d.cut);
});

test('o passo do quadro acompanha o início de cada passo', () => {
  const d = buildDemo('rosetta');
  d.steps.forEach((s, i) => assert.equal(frameAt(d, s.at + 1).step, i));
  assert.equal(sampleAt(d, d.total * 10), d.samples.length - 1);
});
