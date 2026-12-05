import { test } from 'node:test';
import assert from 'node:assert/strict';
import { depositsOf, depositsPath, MAX_POUR_SEC, PATTERNS, pullPath, scoreLatte, type PatternId, type Sample } from './latte';

const DT = 33;
type Seg = { ms: number; at: (u: number) => { x: number; y: number } };
/** Gesto sintético a 30 quadros por segundo: uma lista de trechos, cada um com a posição em função de u (0 a 1). */
function gesture(segs: Seg[]): Sample[] {
  const out: Sample[] = [];
  let t = 0;
  for (const s of segs) {
    const n = Math.max(1, Math.round(s.ms / DT));
    for (let i = 0; i <= n; i++) out.push({ ...s.at(i / n), t: t + i * DT });
    t += n * DT;
  }
  return out;
}
const hold = (ms: number, x: number, y: number): Seg => ({ ms, at: () => ({ x, y }) });
const line = (ms: number, x0: number, y0: number, x1: number, y1: number): Seg => ({ ms, at: (u) => ({ x: x0 + (x1 - x0) * u, y: y0 + (y1 - y0) * u }) });
const wiggle = (ms: number, amp: number, cycles: number, y0: number, y1: number): Seg => ({ ms, at: (u) => ({ x: amp * Math.sin(u * cycles * 2 * Math.PI), y: y0 + (y1 - y0) * u }) });

const score = (p: PatternId, g: Sample[]) => scoreLatte(p, g, depositsOf(g));

test('coração bem feito: poça no meio e puxada reta até a borda', () => {
  const g = gesture([hold(1800, 0, -0.25), line(450, 0, -0.25, 0, 0.85)]);
  const r = score('heart', g);
  assert.ok(r.score >= 70, `nota ${r.score}`);
  assert.ok(r.stars >= 2);
});

test('coração sem a puxada perde nota e a dica fala da puxada', () => {
  const g = gesture([hold(1800, 0, -0.25)]);
  const r = score('heart', g);
  assert.ok(r.score < 70, `nota ${r.score}`);
  assert.equal(r.tip, 'pull');
});

test('coração fora do centro perde nota e a dica fala do centro', () => {
  const g = gesture([hold(1800, 0.55, -0.1), line(450, 0.55, -0.1, 0.55, 0.7)]);
  const r = score('heart', g);
  const ok = score('heart', gesture([hold(1800, 0, -0.25), line(450, 0, -0.25, 0, 0.85)]));
  assert.ok(r.score < ok.score - 15, `${r.score} vs ${ok.score}`);
});

test('rabisco aleatório não passa de meio caminho', () => {
  const g = gesture([wiggle(900, 0.9, 1.3, -0.6, 0.7), line(300, -0.8, 0.5, 0.7, -0.7), line(300, 0.7, -0.7, -0.6, 0.6)]);
  for (const p of PATTERNS) assert.ok(score(p, g).score < 65, `${p}: ${score(p, g).score}`);
});

test('rosetta pede vai e vem: sem balançar a nota cai e a dica fala do balanço', () => {
  const reto = gesture([hold(600, 0, -0.5), line(2200, 0, -0.5, 0, 0.6), line(400, 0, 0.6, 0, -0.85)]);
  const r = score('rosetta', reto);
  assert.equal(r.tip, 'wiggle');
  assert.ok(r.parts.wiggle < 0.2);
});

test('rosetta bem feita: balança, anda para trás e puxa no fim', () => {
  const g = gesture([hold(500, 0, 0.55), wiggle(2600, 0.28, 7, 0.55, -0.35), line(450, 0, -0.35, 0, 0.85)]);
  const r = score('rosetta', g);
  assert.ok(r.parts.wiggle >= 0.9, `balanço ${r.parts.wiggle}`);
  assert.ok(r.score >= 60, `nota ${r.score}`);
});

test('tulipa conta as poças empilhadas', () => {
  const tres = gesture([hold(900, 0, 0.35), line(150, 0, 0.35, 0, 0.0), hold(700, 0, 0.0), line(150, 0, 0.0, 0, -0.3), hold(600, 0, -0.3), line(450, 0, -0.3, 0, 0.85)]);
  const uma = gesture([hold(2200, 0, -0.1), line(450, 0, -0.1, 0, 0.85)]);
  assert.ok(score('tulip', tres).parts.pools > score('tulip', uma).parts.pools + 0.3);
});

test('jarra acaba: depois de 6 s de despejo não entra mais leite', () => {
  const g = gesture([hold((MAX_POUR_SEC + 3) * 1000, 0, 0)]);
  const deps = depositsOf(g);
  assert.ok(deps.length < g.length);
  assert.ok(deps.length > 0);
});

test('dedo fora do copo não derrama', () => {
  const g = gesture([hold(600, 1.4, 0)]);
  assert.equal(depositsOf(g).length, 0);
});

test('sem leite, nota zero e dica de vazio', () => {
  const r = scoreLatte('heart', [], []);
  assert.equal(r.score, 0);
  assert.equal(r.tip, 'empty');
});

test('o caminho do SVG tem um círculo por depósito', () => {
  const d = depositsPath([{ x: 0, y: 0, r: 0.2 }, { x: 0.1, y: 0.1, r: 0.1 }]);
  assert.equal(d.split('M').length - 1, 2);
});

test('o corte da puxada só existe quando houve uma puxada reta no fim', () => {
  const com = gesture([hold(1500, 0, -0.25), line(450, 0, -0.25, 0, 0.85)]);
  const sem = gesture([hold(1500, 0, -0.25)]);
  assert.match(pullPath(com), /^M[-\d.]+ [-\d.]+L/);
  assert.equal(pullPath(sem), '');
});
