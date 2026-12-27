import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dictionaries, LANGS } from '../i18n';
import { MAX_POUR_SEC, PATTERNS, REASONS, milkPath, pourAll, pullOf, scoreLatte, type PatternId, type Sample } from './latte';
import { inside } from './latteFluid';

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

/** O dedo de verdade: treme, repete posições entre dois toques do relógio e para um instante antes de soltar. */
function finger(g: Sample[]): Sample[] {
  const out: Sample[] = [];
  g.forEach((s, i) => {
    out.push({ x: s.x + 0.008 * Math.sin(i * 1.7), y: s.y + 0.008 * Math.cos(i * 2.3), t: s.t });
    if (i % 3 === 0) out.push({ ...out[out.length - 1], t: s.t + 12 });
  });
  const end = out[out.length - 1];
  for (let k = 1; k <= 5; k++) out.push({ ...end, t: end.t + k * DT });
  return out;
}
const score = (p: PatternId, g: Sample[]) => scoreLatte(p, pourAll(g));
const ids = (p: PatternId, g: Sample[]) => score(p, g).why.map((w) => w.id);

const HEART = [hold(2300, 0, -0.3), line(500, 0, -0.3, 0, 0.85)];
const TULIP = [hold(1100, 0, 0.12), line(150, 0, 0.12, 0, -0.2), hold(900, 0, -0.2), line(150, 0, -0.2, 0, -0.52), hold(700, 0, -0.52), line(500, 0, -0.52, 0, 0.85)];
const ROSETTA = [hold(300, 0, 0.25), wiggle(3000, 0.25, 5, 0.25, -0.55), line(500, 0, -0.55, 0, 0.85)];

test('os três desenhos bem feitos tiram três estrelas, também com o dedo de verdade', () => {
  for (const [p, segs] of [['heart', HEART], ['tulip', TULIP], ['rosetta', ROSETTA]] as const) {
    assert.equal(score(p, gesture(segs)).stars, 3, `${p}: ${JSON.stringify(score(p, gesture(segs)))}`);
    assert.equal(score(p, finger(gesture(segs))).stars, 3, `${p} com o dedo: ${JSON.stringify(score(p, finger(gesture(segs))))}`);
  }
});

test('a puxada é reconhecida mesmo com amostras repetidas e uma parada no fim', () => {
  const p = pullOf(finger(gesture(HEART)));
  assert.ok(p && !p.up && p.len > 0.9, JSON.stringify(p));
  assert.equal(pullOf(gesture([hold(2000, 0, 0)])), null);
});

test('o coração tem o recorte em cima, dois lóbulos e a ponta embaixo', () => {
  const { blobs } = pourAll(gesture(HEART));
  const milk = (x: number, y: number) => blobs.some((b) => inside(b, x, y));
  const top = (x: number) => {
    for (let y = -1; y < 1; y += 0.01) if (milk(x, y)) return y;
    return 1;
  };
  assert.ok(top(0) > top(-0.25) + 0.15 && top(0) > top(0.25) + 0.15, 'recorte');
  const width = (y: number) => {
    let n = 0;
    for (let x = -1; x < 1; x += 0.01) if (milk(x, y)) n++;
    return n * 0.01;
  };
  assert.ok(width(-0.2) > width(0.3) && width(0.3) > width(0.6) + 0.05, 'afina até a ponta');
});

test('cada erro recebe o seu motivo como o principal', () => {
  const cases: [string, PatternId, Seg[]][] = [
    ['noPull', 'heart', [hold(2300, 0, -0.3)]],
    ['pullShort', 'heart', [hold(2300, 0, -0.3), line(200, 0, -0.3, 0, 0.1)]],
    ['pullRight', 'heart', [hold(2300, 0, -0.3), line(500, 0, -0.3, 0.6, 0.65)]],
    ['pullLeft', 'heart', [hold(2300, 0, -0.3), line(500, 0, -0.3, -0.6, 0.65)]],
    ['pullUp', 'heart', [hold(2300, 0, 0.3), line(500, 0, 0.3, 0, -0.85)]],
    ['pullSlow', 'heart', [hold(1500, 0, -0.3), line(3500, 0, -0.3, 0, 0.8)]],
    ['pullHeld', 'heart', [...HEART, hold(1500, 0, 0.85)]],
    ['small', 'heart', [hold(500, 0, -0.3), line(500, 0, -0.3, 0, 0.85)]],
    ['big', 'heart', [hold(5400, 0, -0.3), line(500, 0, -0.3, 0, 0.85)]],
    ['left', 'heart', [hold(2300, -0.45, -0.3), line(500, -0.45, -0.3, -0.45, 0.75)]],
    ['right', 'heart', [hold(2300, 0.45, -0.3), line(500, 0.45, -0.3, 0.45, 0.75)]],
    ['onePool', 'tulip', HEART],
    ['twoPools', 'tulip', [hold(1300, 0, 0.1), line(150, 0, 0.1, 0, -0.3), hold(1200, 0, -0.3), line(500, 0, -0.3, 0, 0.85)]],
    ['noWiggle', 'rosetta', [hold(300, 0, 0.25), line(2500, 0, 0.25, 0, -0.55), line(500, 0, -0.55, 0, 0.85)]],
    ['fewWiggles', 'rosetta', [hold(300, 0, 0.25), wiggle(2500, 0.25, 1.5, 0.25, -0.55), line(500, 0, -0.55, 0, 0.85)]],
    ['noRetreat', 'rosetta', [hold(300, 0, 0), wiggle(2800, 0.25, 5, 0, -0.05), line(500, 0, -0.05, 0, 0.85)]],
  ];
  for (const [id, p, segs] of cases) {
    const r = score(p, finger(gesture(segs)));
    assert.equal(r.why[0]?.id, id, `${p}/${id}: ${JSON.stringify(r)}`);
  }
});

test('quem contorna o coração em vez de encher ouve que o dedo não parou', () => {
  const g = gesture([{ ms: 2500, at: (u) => ({ x: 0.45 * Math.sin(u * 2 * Math.PI), y: -0.2 - 0.45 * Math.cos(u * 2 * Math.PI) }) }]);
  assert.ok(ids('heart', g).includes('noHold'), ids('heart', g).join());
  assert.ok(score('heart', g).score < 65);
});

test('os motivos vêm sem repetição, no máximo três, e só para o que falhou', () => {
  const r = score('tulip', gesture([hold(700, 0.4, 0)]));
  assert.ok(r.why.length <= 3 && r.why.length > 0);
  assert.equal(new Set(r.why.map((w) => w.id)).size, r.why.length);
  assert.deepEqual(ids('heart', gesture(HEART)), []);
});

test('todo motivo tem título e conserto nos três idiomas', () => {
  for (const l of LANGS) for (const id of REASONS) for (const k of ['why', 'fix']) assert.ok((dictionaries[l] as Record<string, string>)[`latte.${k}.${id}`], `${l}: ${k}.${id}`);
});

test('rabisco aleatório não passa de meio caminho', () => {
  const g = gesture([wiggle(900, 0.9, 1.3, -0.6, 0.7), line(300, -0.8, 0.5, 0.7, -0.7), line(300, 0.7, -0.7, -0.6, 0.6)]);
  for (const p of PATTERNS) assert.ok(score(p, g).score < 65, `${p}: ${score(p, g).score}`);
});

test('o leite nunca passa da borda e o desenho continua leve', () => {
  const g = gesture([hold(1500, 0.7, 0), wiggle(4500, 0.6, 9, 0.6, -0.6)]);
  const { blobs } = pourAll(g);
  for (const b of blobs) for (let i = 0; i < b.length; i += 2) assert.ok(Number.isFinite(b[i]) && Math.hypot(b[i], b[i + 1]) <= 1);
  assert.ok(blobs.reduce((n, b) => n + b.length / 2, 0) < 6000);
});

test('jarra acaba: depois de 6 s de despejo não entra mais leite', () => {
  const full = pourAll(gesture([hold(MAX_POUR_SEC * 1000, 0, 0)]));
  const more = pourAll(gesture([hold((MAX_POUR_SEC + 3) * 1000, 0, 0)]));
  assert.ok(full.blobs.length > 0);
  assert.equal(milkPath(more), milkPath(full));
});

test('dedo fora do copo não derrama', () => {
  assert.equal(pourAll(gesture([hold(600, 1.4, 0)])).blobs.length, 0);
});

test('sem leite, nota zero e o motivo é a falta de leite', () => {
  const r = score('heart', []);
  assert.equal(r.score, 0);
  assert.deepEqual(r.why, [{ id: 'empty', n: 0 }]);
});
