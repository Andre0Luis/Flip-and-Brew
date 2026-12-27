import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LATTE_SHAPES } from '../data/latteShapes';
import { PATTERNS, newPour, pourStep } from './latte';
import { buildDemo, cueOf, frameAt, guideMarks, sampleAt } from './latteDemo';

test('o tutorial de cada desenho tira boa nota no próprio simulador', () => {
  for (const p of PATTERNS) {
    const d = buildDemo(p);
    assert.equal(d.result().stars, 3, `${p}: nota ${d.result().score}`);
  }
});

test('o tutorial termina antes de a jarra acabar e com a puxada', () => {
  for (const p of PATTERNS) {
    const d = buildDemo(p);
    assert.ok(d.total < 6000, `${p}: ${d.total} ms`);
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

test('voltar no vídeo mostra o mesmo leite de antes', () => {
  const d = buildDemo('heart');
  const mid = frameAt(d, d.total / 2).milk;
  frameAt(d, d.total);
  assert.equal(frameAt(d, d.total / 2).milk, mid);
  assert.notEqual(frameAt(d, d.total).milk, mid);
});

test('os desenhos prontos estão em dia com o simulador (senão, npm run latte:shapes)', () => {
  for (const p of PATTERNS) {
    const d = buildDemo(p);
    assert.equal(LATTE_SHAPES[p], d.at(d.samples.length - 1).milk, p);
  }
});

test('o guia mostra onde segurar e para onde ir, e cada passo acende uma parte', () => {
  for (const p of PATTERNS) {
    const marks = guideMarks(p);
    for (const s of buildDemo(p).steps) assert.equal(marks.filter((m) => m.steps.includes(s.id)).length, 1, `${p}: ${s.id}`);
  }
  assert.equal(guideMarks('tulip').filter((m) => m.kind === 'hold').length, 3);
});

test('seguindo o roteiro, a dica do treino passa pelos mesmos passos do tutorial', () => {
  for (const p of PATTERNS) {
    const d = buildDemo(p);
    const pour = newPour();
    const seen: string[] = [];
    for (const s of d.samples) {
      pourStep(pour, s);
      const c = cueOf(p, pour);
      if (seen[seen.length - 1] !== c) seen.push(c);
    }
    assert.deepEqual(seen, d.steps.map((s) => s.id), p);
  }
});

test('no começo não há leite; no fim some o bico', () => {
  const d = buildDemo('tulip');
  const first = frameAt(d, -1);
  assert.equal(first.milk, '');
  assert.equal(first.done, false);
  const mid = frameAt(d, d.total / 2);
  assert.ok(mid.spout);
  const end = frameAt(d, d.total);
  assert.equal(end.done, true);
  assert.equal(end.spout, null);
});

test('o passo do quadro acompanha o início de cada passo', () => {
  const d = buildDemo('rosetta');
  d.steps.forEach((s, i) => assert.equal(frameAt(d, s.at + 1).step, i));
  assert.equal(sampleAt(d, d.total * 10), d.samples.length - 1);
});
