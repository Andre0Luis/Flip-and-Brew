// Simulador de latte art: funções puras, sem React, para testar em Node.
// O copo é visto de cima e as coordenadas vão de -1 a 1 (borda do café em raio 1). O dedo é o bico da jarra.
// O leite em si (manchas que se empurram e se arrastam) está em latteFluid.ts; aqui ficam o gesto e a nota.
import { blobsPath, drag, drop, tidy, type Blob } from './latteFluid';

export type PatternId = 'heart' | 'tulip' | 'rosetta';
export const PATTERNS: PatternId[] = ['heart', 'tulip', 'rosetta'];

export type Point = { x: number; y: number };
export type Sample = Point & { t: number };

/** Raio do café na tela, em unidades do copo. Fora disso o leite cai na borda e não conta. */
export const CUP_R = 1;
/** Leite da jarra, em segundos de despejo. Acabou, o dedo não desenha mais. */
export const MAX_POUR_SEC = 6;

/** Leite por segundo com a jarra parada (raio ao quadrado da gota). */
const FLOW = 0.16;
/** Balançando, o mesmo leite se espalha num risco: sai menos por ponto. */
const FLOW_SWAY = 0.5;
/** Na puxada a jarra sobe e cai só um fio. */
const FLOW_PULL = 0.02;
/** O jato empurra o leite para a frente (para baixo na tela), por segundo. É o que curva as folhas e as camadas. */
const JET = 0.8;
const JET_REACH = 0.22;
/** Depois da puxada a jarra está no alto: o leite só volta a cair se o dedo ficar parado mais que isto, em ms. */
const LIFT_MS = 350;
/** Janela, em ms, para saber se a jarra está sendo puxada. */
const PULL_WINDOW = 120;
/** Velocidade (unidades por segundo) em que o movimento começa a contar como puxada, e a faixa até contar por inteiro. */
const PULL_SPEED = 0.45;
const PULL_RAMP = 0.4;

const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const dist = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);

/** Estado do despejo enquanto o dedo está no copo. */
export type Pour = {
  samples: Sample[];
  blobs: Blob[];
  /** tempo de despejo acumulado, em segundos */
  poured: number;
  /** quanto disso foi balançando: folhas finas se arrastam menos que uma poça inteira */
  swayed: number;
  /** quando a última puxada para baixo passou, em ms */
  pulledAt: number;
};

export const newPour = (): Pour => ({ samples: [], blobs: [], poured: 0, swayed: 0, pulledAt: -Infinity });

/** Velocidade em linha reta até a amostra `i`, na janela de `ms` antes dela. */
export function velocityAt(samples: Sample[], i = samples.length - 1, ms = PULL_WINDOW): Point {
  const last = samples[i];
  let k = i;
  while (k > 0 && last.t - samples[k - 1].t <= ms) k--;
  const dt = last ? (last.t - samples[k].t) / 1000 : 0;
  return dt > 0 ? { x: (last.x - samples[k].x) / dt, y: (last.y - samples[k].y) / dt } : { x: 0, y: 0 };
}

/** Acrescenta uma posição do dedo e move o leite. Devolve se o desenho mudou (não muda se a jarra esvaziou ou o dedo saiu do copo). */
export function pourStep(p: Pour, s: Sample): boolean {
  const prev = p.samples[p.samples.length - 1] ?? s;
  p.samples.push(s);
  const dt = Math.min(0.2, (s.t - prev.t) / 1000);
  p.poured += dt;
  if (p.poured > MAX_POUR_SEC || Math.hypot(s.x, s.y) > CUP_R || dt <= 0) return false;

  const v = velocityAt(p.samples);
  const speed = Math.hypot(v.x, v.y);
  const along = Math.abs(v.y) > Math.abs(v.x);
  const fast = along ? clamp((speed - PULL_SPEED) / PULL_RAMP) : 0;
  // Recuar depressa é trocar de lugar: a jarra levanta e o leite para.
  if (fast > 0.5 && v.y < 0) return false;
  if (fast > 0.5) p.pulledAt = s.t;
  else if (s.t - p.pulledAt < LIFT_MS) return false;
  const sway = along ? 0 : clamp(speed);
  const area = FLOW * dt * (1 + (FLOW_SWAY - 1) * sway) * (1 - fast) + FLOW * FLOW_PULL * dt * fast;

  const len = dist(prev, s);
  // Cada gota nasce dentro da anterior, para o risco sair inteiro: quanto mais rápido, mais gotas e mais finas.
  const pulling = fast > 0.5;
  const n = Math.max(1, Math.min(12, Math.ceil(pulling ? len / 0.03 : (len * len * 1.5) / area)));
  const r = Math.max(Math.sqrt(area / n), pulling ? 0.004 : (len / n) * 1.2);
  p.swayed += sway * dt;
  const mx = ((s.x - prev.x) / n) * fast, my = ((s.y - prev.y) / n) * fast;
  const move = Math.hypot(mx, my);
  const body = 1 / (1 + p.swayed);
  const jet = (JET * (1 - 0.25 * sway) * (1 - fast) * dt) / n;
  for (let k = 1; k <= n; k++) {
    const x = prev.x + ((s.x - prev.x) * k) / n, y = prev.y + ((s.y - prev.y) * k) / n;
    if (move > 0) {
      const ux = mx / move, uy = my / move;
      // O fio arrasta o que toca, o corpo do desenho afina atrás dele e o café de trás entra no recorte.
      drag(p.blobs, x, y, mx * 0.27 * body, my * 0.27 * body, 0.24);
      drag(p.blobs, x, y, mx * 0.75, my * 0.75, 0.04);
      drag(p.blobs, x - ux * 0.35, y - uy * 0.35, mx * 0.35, my * 0.35, 0.2);
      drag(p.blobs, x - ux * 0.55, y - uy * 0.55, mx * 0.35, my * 0.35, 0.2);
    }
    if (jet > 0) drag(p.blobs, x, y + JET_REACH * 0.6, 0, jet, JET_REACH);
    drop(p.blobs, x, y, r);
    tidy(p.blobs, x, y);
  }
  return true;
}

/** Para testes e reprocessamentos: o leite que uma sequência de amostras deixa no copo. */
export function pourAll(samples: Sample[]): Pour {
  const p = newPour();
  for (const s of samples) pourStep(p, s);
  return p;
}

export const milkPath = (p: Pour): string => blobsPath(p.blobs);

// ---------- Leitura do gesto ----------

/** Pontos onde o bico parou por um tempo (uma poça de leite se forma ali). */
export function dwellsOf(samples: Sample[]): (Point & { ms: number })[] {
  const out: (Point & { ms: number })[] = [];
  if (!samples.length) return out;
  let anchor = samples[0];
  const close = (endT: number) => {
    if (endT - anchor.t >= 350) out.push({ x: anchor.x, y: anchor.y, ms: endT - anchor.t });
  };
  for (const s of samples) {
    if (dist(anchor, s) <= 0.1) continue;
    close(s.t);
    anchor = s;
  }
  close(samples[samples.length - 1].t);
  return out;
}

export type Pull = {
  /** índice da amostra em que a puxada começa */
  start: number;
  from: Point;
  to: Point;
  len: number;
  /** desvio da vertical, em graus (positivo para a direita) */
  deg: number;
  up: boolean;
  /** quanto o dedo ficou parado na ponta antes de soltar, em ms */
  heldMs: number;
};

/**
 * O risco final que fecha o desenho. O dedo de verdade para um instante antes de soltar, então a parada do fim é
 * descontada, e a velocidade é medida numa janela curta: uma amostra repetida no meio do risco não o interrompe.
 */
export function pullOf(samples: Sample[]): Pull | null {
  if (samples.length < 4) return null;
  const tail = samples[samples.length - 1];
  let end = samples.length - 1;
  while (end > 0 && dist(samples[end - 1], tail) < 0.03) end--;
  if (end < 1) return null;
  const v0 = velocityAt(samples, end);
  const dir = Math.sign(v0.y) || 1;
  let start = end;
  while (start > 0) {
    const v = velocityAt(samples, start);
    if (v.y * dir < PULL_SPEED || Math.abs(v.x) > Math.abs(v.y) * 1.4) break;
    start--;
  }
  const from = samples[start], to = samples[end];
  const len = dist(from, to);
  if (len < 0.2) return null;
  const deg = Math.round((Math.atan2(to.x - from.x, Math.abs(to.y - from.y)) * 180) / Math.PI);
  return { start, from, to, len, deg, up: dir < 0, heldMs: tail.t - samples[end].t };
}

/** Idas e voltas do bico: quantas viradas houve e a largura média de cada uma. */
export function swaysOf(samples: Sample[]): { n: number; width: number } {
  let dir = 0, edge = samples[0]?.x ?? 0, n = 0, sum = 0, from = edge;
  for (const s of samples) {
    if (dir >= 0 && s.x < edge - 0.07) {
      if (dir === 1) {
        n++;
        sum += Math.abs(edge - from);
        from = edge;
      }
      dir = -1;
      edge = s.x;
    } else if (dir <= 0 && s.x > edge + 0.07) {
      if (dir === -1) {
        n++;
        sum += Math.abs(edge - from);
        from = edge;
      }
      dir = 1;
      edge = s.x;
    } else if ((dir === 1 && s.x > edge) || (dir === -1 && s.x < edge)) edge = s.x;
  }
  return { n, width: n ? sum / n : 0 };
}

// ---------- Nota ----------

const GRID = 48;
const cell = (i: number) => ((i + 0.5) / GRID) * 2 - 1;

/** Quadriculado do copo: true onde há leite. */
export function rasterize(blobs: Blob[]): boolean[] {
  const g = new Array<boolean>(GRID * GRID).fill(false);
  for (const b of blobs)
    for (let j = 0; j < GRID; j++) {
      const y = cell(j);
      const xs: number[] = [];
      for (let i = 0, k = b.length - 2; i < b.length; k = i, i += 2)
        if (b[i + 1] > y !== b[k + 1] > y) xs.push(((b[k] - b[i]) * (y - b[i + 1])) / (b[k + 1] - b[i + 1]) + b[i]);
      xs.sort((a, c) => a - c);
      for (let q = 0; q + 1 < xs.length; q += 2)
        for (let i = Math.max(0, Math.ceil(((xs[q] + 1) / 2) * GRID - 0.5)); i < GRID && cell(i) <= xs[q + 1]; i++) g[j * GRID + i] = true;
    }
  return g;
}

const CUP_CELLS = (() => {
  let n = 0;
  for (let j = 0; j < GRID; j++) for (let i = 0; i < GRID; i++) if (Math.hypot(cell(i), cell(j)) <= CUP_R) n++;
  return n;
})();

export type Parts = { size: number; center: number; symmetry: number; pull: number; pools: number; wiggle: number };

/** O que deu errado, com nome próprio: cada um tem um título e um conserto (`latte.why.<id>` e `latte.fix.<id>`). */
export const REASONS = [
  'empty', 'small', 'big', 'left', 'right', 'high', 'low', 'heavyLeft', 'heavyRight',
  'noPull', 'pullUp', 'pullSlow', 'pullShort', 'pullLeft', 'pullRight', 'pullHeld',
  'noHold', 'manyHolds', 'onePool', 'twoPools', 'manyPools', 'closePools', 'crookedPools',
  'noWiggle', 'fewWiggles', 'narrowWiggle', 'noRetreat',
] as const;
export type ReasonId = (typeof REASONS)[number];
/** `n` é o número medido que aparece no texto (segundos, graus, poças ou balanços). */
export type Reason = { id: ReasonId; n: number };

export type Result = {
  score: number;
  parts: Parts;
  /** o que mais tirou nota, do pior para o menor; vazio quando o desenho saiu bom */
  why: Reason[];
  /** a parte que saiu melhor, se alguma saiu boa */
  good: keyof Parts | null;
  stars: 0 | 1 | 2 | 3;
};

/** Cobertura ideal da superfície (fração do café coberta de leite) e altura do centro do desenho, por desenho. */
const TARGET: Record<PatternId, { cover: [number, number]; y: number }> = {
  heart: { cover: [0.2, 0.42], y: -0.1 },
  tulip: { cover: [0.22, 0.5], y: 0 },
  rosetta: { cover: [0.14, 0.45], y: 0 },
};

const WEIGHTS: Record<PatternId, Parts> = {
  heart: { size: 0.2, center: 0.15, symmetry: 0.15, pull: 0.35, pools: 0.15, wiggle: 0 },
  tulip: { size: 0.13, center: 0.12, symmetry: 0.12, pull: 0.25, pools: 0.38, wiggle: 0 },
  rosetta: { size: 0.12, center: 0.12, symmetry: 0.12, pull: 0.22, pools: 0, wiggle: 0.42 },
};

type Graded = { value: number; why: Reason };
const graded = (value: number, id: ReasonId, n = 0): Graded => ({ value: clamp(value), why: { id, n } });

function gradeSize(cover: number, samples: Sample[], pattern: PatternId): Graded {
  const [lo, hi] = TARGET[pattern].cover;
  const sec = samples.length ? Math.round((samples[samples.length - 1].t - samples[0].t) / 100) / 10 : 0;
  if (cover < lo) return graded(cover / lo, 'small', sec);
  return graded(1 - Math.max(0, cover - hi) / 0.25, 'big', sec);
}

function gradeCenter(mean: Point, pattern: PatternId): Graded {
  const dx = mean.x, dy = mean.y - TARGET[pattern].y;
  const lx = Math.max(0, Math.abs(dx) - 0.04) * 2.6, ly = Math.max(0, Math.abs(dy) - 0.15) * 1.8;
  return graded(1 - lx - ly, lx >= ly ? (dx < 0 ? 'left' : 'right') : dy < 0 ? 'high' : 'low');
}

/** Compara o desenho com o próprio espelho em volta do meio dele, para não punir duas vezes quem saiu do centro. */
function gradeSymmetry(g: boolean[], mean: Point): Graded {
  const axis = Math.round(((mean.x + 1) / 2) * GRID * 2 - 1);
  let both = 0, either = 0, skew = 0;
  for (let j = 0; j < GRID; j++)
    for (let i = 0; i < GRID; i++) {
      const m = axis - i;
      const a = g[j * GRID + i], b = m >= 0 && m < GRID && g[j * GRID + m];
      if (a || b) either++;
      if (a && b) both++;
      if (a) skew += (cell(i) - mean.x) ** 3;
    }
  const same = either ? both / either : 0;
  return graded((same - 0.35) / 0.45, skew < 0 ? 'heavyLeft' : 'heavyRight', Math.round(same * 100));
}

function gradePull(samples: Sample[]): Graded {
  const p = pullOf(samples);
  const end = samples[samples.length - 1];
  if (!p) {
    // Desceu, mas devagar: o leite engrossou em vez de afinar.
    const lowest = dwellsOf(samples)[0] ?? samples[0];
    return end.y - lowest.y > 0.35 ? graded(0.25, 'pullSlow') : graded(0, 'noPull');
  }
  if (p.up) return graded(0.1, 'pullUp');
  const reach = clamp((p.to.y - 0.1) / 0.5) * clamp(p.len / 0.6);
  const straight = clamp(1 - Math.max(0, Math.abs(p.deg) - 6) / 30);
  const still = clamp(1 - Math.max(0, p.heldMs - 350) / 1200);
  const value = reach * straight * still;
  if (still < reach && still < straight) return graded(value, 'pullHeld', Math.round(p.heldMs / 100) / 10);
  if (straight < reach) return graded(value, p.deg < 0 ? 'pullLeft' : 'pullRight', Math.abs(p.deg));
  return graded(value, 'pullShort');
}

function gradePools(samples: Sample[], pattern: PatternId): Graded {
  // A parada na ponta, depois da puxada, já conta na puxada.
  const p = pullOf(samples);
  const pools = dwellsOf(p ? samples.slice(0, p.start + 1) : samples);
  const n = pools.length;
  if (pattern === 'heart') return n === 0 ? graded(0, 'noHold') : graded(1 - (n - 1) * 0.4, 'manyHolds', n);
  if (n === 0) return graded(0, 'noHold');
  if (n === 1) return graded(0.15, 'onePool');
  if (n === 2) return graded(0.55, 'twoPools');
  let gap = Infinity, off = 0;
  for (let i = 1; i < n; i++) {
    gap = Math.min(gap, pools[i - 1].y - pools[i].y);
    off = Math.max(off, Math.abs(pools[i].x - pools[0].x));
  }
  const options = [
    graded(1 - Math.max(0, n - 4) * 0.25, 'manyPools', n),
    graded((gap + 0.05) / 0.22, 'closePools'),
    graded(1 - Math.max(0, off - 0.08) / 0.3, 'crookedPools'),
  ];
  return options.reduce((a, b) => (b.value < a.value ? b : a));
}

function gradeWiggle(samples: Sample[]): Graded {
  const p = pullOf(samples);
  const body = p ? samples.slice(0, p.start + 1) : samples;
  const { n, width } = swaysOf(body);
  if (n < 2) return graded(0, 'noWiggle');
  const back = body[0].y - Math.min(...body.map((s) => s.y));
  const options = [graded(n / 7, 'fewWiggles', n), graded(width / 0.26, 'narrowWiggle'), graded(back / 0.5, 'noRetreat')];
  return options.reduce((a, b) => (b.value < a.value ? b : a));
}

export function scoreLatte(pattern: PatternId, { samples, blobs }: Pour): Result {
  const g = rasterize(blobs);
  let n = 0, sx = 0, sy = 0;
  g.forEach((on, i) => {
    if (!on) return;
    n++;
    sx += cell(i % GRID);
    sy += cell(Math.floor(i / GRID));
  });
  const cover = n / CUP_CELLS;
  if (cover < 0.015) return { score: 0, parts: { size: 0, center: 0, symmetry: 0, pull: 0, pools: 0, wiggle: 0 }, why: [{ id: 'empty', n: 0 }], good: null, stars: 0 };
  const mean = { x: sx / n, y: sy / n };
  const grades: Record<keyof Parts, Graded> = {
    size: gradeSize(cover, samples, pattern),
    center: gradeCenter(mean, pattern),
    symmetry: gradeSymmetry(g, mean),
    pull: gradePull(samples),
    pools: gradePools(samples, pattern),
    wiggle: gradeWiggle(samples),
  };
  const w = WEIGHTS[pattern];
  const keys = (Object.keys(w) as (keyof Parts)[]).filter((k) => w[k] > 0);
  const parts = Object.fromEntries(Object.entries(grades).map(([k, v]) => [k, v.value])) as Parts;
  const score = Math.round(keys.reduce((sum, k) => sum + parts[k] * w[k], 0) * 100);
  const loss = (k: keyof Parts) => w[k] * (1 - parts[k]);
  const why = keys
    .filter((k) => parts[k] < 0.8)
    .sort((a, b) => loss(b) - loss(a))
    .slice(0, 3)
    .map((k) => grades[k].why);
  const best = keys.reduce((a, b) => (parts[b] * w[b] > parts[a] * w[a] ? b : a));
  return { score, parts, why, good: parts[best] >= 0.8 ? best : null, stars: score >= 85 ? 3 : score >= 65 ? 2 : score >= 40 ? 1 : 0 };
}
