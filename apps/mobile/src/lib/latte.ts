// Simulador de latte art: funções puras, sem React, para testar em Node.
// O copo é visto de cima e as coordenadas vão de -1 a 1 (borda do café em raio 1). O dedo é o bico da jarra.

export type PatternId = 'heart' | 'tulip' | 'rosetta';
export const PATTERNS: PatternId[] = ['heart', 'tulip', 'rosetta'];

export type Sample = { x: number; y: number; t: number };
export type Deposit = { x: number; y: number; r: number };

/** Raio do café na tela, em unidades do copo. Fora disso o leite cai na borda e não conta. */
export const CUP_R = 1;
/** Leite da jarra, em segundos de despejo. Acabou, o dedo não desenha mais. */
export const MAX_POUR_SEC = 6;
export const R_MIN = 0.035;
export const R_MAX = 0.3;
/** Velocidade líquida (unidades por segundo) a partir da qual o traço já é um risco fino, não uma poça. */
export const FAST = 1.4;
/** Janela, em ms, para medir se a jarra está andando ou só balançando no lugar. */
export const WINDOW_MS = 350;

const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const dist = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.hypot(a.x - b.x, a.y - b.y);

/** Estado do despejo enquanto o dedo está no copo. */
export type Pour = {
  samples: Sample[];
  deposits: Deposit[];
  /** tempo de despejo acumulado, em segundos */
  poured: number;
  /** última poça (círculo grande) e o raio dela, para puxar a ponta do coração */
  pool: Deposit | null;
};

export const newPour = (): Pour => ({ samples: [], deposits: [], poured: 0, pool: null });

/** Quanto o bico andou, em linha reta, na última janela de tempo. */
export function netSpeed(samples: Sample[]): number {
  const last = samples[samples.length - 1];
  if (!last) return 0;
  let first = last;
  for (let i = samples.length - 2; i >= 0; i--) {
    if (last.t - samples[i].t > WINDOW_MS) break;
    first = samples[i];
  }
  const dt = (last.t - first.t) / 1000;
  return dt > 0 ? dist(first, last) / dt : 0;
}

/** Quanto o bico avançou no eixo do copo (de cima para baixo ou o contrário) por segundo: o vai e vem lateral não conta. */
export function forwardSpeed(samples: Sample[]): number {
  const last = samples[samples.length - 1];
  if (!last) return 0;
  let first = last;
  for (let i = samples.length - 2; i >= 0; i--) {
    if (last.t - samples[i].t > WINDOW_MS) break;
    first = samples[i];
  }
  const dt = (last.t - first.t) / 1000;
  return dt > 0 ? Math.abs(last.y - first.y) / dt : 0;
}

/** Quanto o bico percorreu de caminho (somando o vai e vem) por segundo, na última janela. */
export function pathSpeed(samples: Sample[]): number {
  const last = samples[samples.length - 1];
  if (!last) return 0;
  let len = 0;
  let first = last;
  for (let i = samples.length - 2; i >= 0; i--) {
    if (last.t - samples[i].t > WINDOW_MS) break;
    len += dist(samples[i], samples[i + 1]);
    first = samples[i];
  }
  const dt = (last.t - first.t) / 1000;
  return dt > 0 ? len / dt : 0;
}

/** Acrescenta uma posição do dedo. Devolve os novos depósitos de leite (vazio se a jarra esvaziou ou o dedo saiu do copo). Entre duas posições distantes, o leite preenche o caminho. */
export function pourStep(p: Pour, s: Sample): Deposit[] {
  const prev = p.samples[p.samples.length - 1];
  p.samples.push(s);
  if (prev) p.poured += Math.min(0.2, (s.t - prev.t) / 1000);
  if (p.poured > MAX_POUR_SEC || Math.hypot(s.x, s.y) > CUP_R) return [];
  const speed = netSpeed(p.samples);
  const slow = 1 - clamp(speed / FAST);
  const grow = clamp(0.35 + (0.65 * p.poured) / 2.2);
  // Balançando de lado a lado (anda muito, mas não sai do lugar), o fluxo é constante e desenha as folhas da rosetta: traço médio.
  const wiggling = pathSpeed(p.samples) > FAST * 0.9 && forwardSpeed(p.samples) < FAST * 0.6;
  let r = wiggling ? 0.03 + 0.015 * grow : R_MIN + (R_MAX - R_MIN) * slow * grow;
  // Puxando rápido para fora de uma poça, o leite é arrastado: o traço afina até a ponta (a ponta do coração).
  if (p.pool && speed > FAST * 0.55) {
    const d = dist(p.pool, s);
    const taper = clamp(1 - d / (p.pool.r * 2.5));
    r = Math.min(r + p.pool.r * 0.5 * taper, p.pool.r * taper + R_MIN);
  }
  r = clamp(r, R_MIN, R_MAX);
  const out: Deposit[] = [];
  if (prev && prev !== s) {
    const gap = dist(prev, s);
    const n = Math.min(12, Math.floor(gap / Math.max(0.03, r * 0.8)));
    for (let i = 1; i <= n; i++) {
      const u = i / (n + 1);
      out.push({ x: prev.x + (s.x - prev.x) * u, y: prev.y + (s.y - prev.y) * u, r });
    }
  }
  const dep: Deposit = { x: s.x, y: s.y, r };
  out.push(dep);
  for (const d of out) p.deposits.push(d);
  if (r > 0.18 && (!p.pool || dist(p.pool, dep) > 0.12 || r > p.pool.r)) p.pool = dep;
  return out;
}

/** Para testes e reprocessamentos: todos os depósitos de uma sequência de amostras. */
export function depositsOf(samples: Sample[]): Deposit[] {
  const p = newPour();
  for (const s of samples) pourStep(p, s);
  return p.deposits;
}

// ---------- Nota ----------

const GRID = 48;

/** Quadriculado do copo: true onde há leite. */
export function rasterize(deps: Deposit[]): boolean[] {
  const g = new Array<boolean>(GRID * GRID).fill(false);
  for (const d of deps) {
    const x0 = Math.max(0, Math.floor(((d.x - d.r + 1) / 2) * GRID));
    const x1 = Math.min(GRID - 1, Math.ceil(((d.x + d.r + 1) / 2) * GRID));
    const y0 = Math.max(0, Math.floor(((d.y - d.r + 1) / 2) * GRID));
    const y1 = Math.min(GRID - 1, Math.ceil(((d.y + d.r + 1) / 2) * GRID));
    for (let j = y0; j <= y1; j++)
      for (let i = x0; i <= x1; i++) {
        const cx = ((i + 0.5) / GRID) * 2 - 1;
        const cy = ((j + 0.5) / GRID) * 2 - 1;
        if (Math.hypot(cx - d.x, cy - d.y) <= d.r && Math.hypot(cx, cy) <= CUP_R) g[j * GRID + i] = true;
      }
  }
  return g;
}

const CUP_CELLS = (() => {
  let n = 0;
  for (let j = 0; j < GRID; j++) for (let i = 0; i < GRID; i++) if (Math.hypot(((i + 0.5) / GRID) * 2 - 1, ((j + 0.5) / GRID) * 2 - 1) <= CUP_R) n++;
  return n;
})();

export type Parts = { size: number; center: number; symmetry: number; pull: number; pools: number; wiggle: number };
export type TipKey = 'empty' | 'small' | 'big' | 'center' | 'symmetry' | 'pull' | 'pools' | 'wiggle' | 'great';
export type Result = { score: number; parts: Parts; tip: TipKey; stars: 0 | 1 | 2 | 3 };

/** Cobertura ideal da superfície, por desenho (fração do café coberta de leite). */
const TARGET_COVER: Record<PatternId, [number, number]> = { heart: [0.22, 0.45], tulip: [0.24, 0.5], rosetta: [0.05, 0.4] };

function coverage(g: boolean[]) {
  let n = 0;
  for (const v of g) if (v) n++;
  return n / CUP_CELLS;
}

function centerScore(g: boolean[]) {
  let n = 0, sx = 0, sy = 0;
  for (let j = 0; j < GRID; j++)
    for (let i = 0; i < GRID; i++)
      if (g[j * GRID + i]) {
        n++;
        sx += ((i + 0.5) / GRID) * 2 - 1;
        sy += ((j + 0.5) / GRID) * 2 - 1;
      }
  if (!n) return 0;
  // Só o desvio lateral pesa muito: o leite começa no meio e a ponta pode ir para um dos lados na vertical.
  return clamp(1 - (Math.abs(sx / n) * 2.2 + Math.abs(sy / n) * 0.9));
}

/** Parte do desenho que é igual ao próprio espelho (esquerda x direita). */
function symmetryScore(g: boolean[]) {
  let both = 0, either = 0;
  for (let j = 0; j < GRID; j++)
    for (let i = 0; i < GRID; i++) {
      const a = g[j * GRID + i];
      const b = g[j * GRID + (GRID - 1 - i)];
      if (a || b) either++;
      if (a && b) both++;
    }
  return either ? both / either : 0;
}

/** Índice onde começa o risco final, rápido e reto (andando de trás para frente enquanto o bico anda depressa). */
function pullStart(samples: Sample[]): number {
  let start = samples.length - 1;
  while (start > 0 && (Math.hypot(samples[start].x - samples[start - 1].x, samples[start].y - samples[start - 1].y) / Math.max(1, samples[start].t - samples[start - 1].t)) * 1000 > FAST * 0.4) start--;
  return start;
}

/** O risco final como linha (caminho SVG), para desenhar o corte escuro que a puxada deixa no leite. Vazio se não houve puxada. */
export function pullPath(samples: Sample[]): string {
  if (samples.length < 4) return '';
  const start = pullStart(samples);
  const run = samples.slice(start);
  let len = 0;
  for (let i = 1; i < run.length; i++) len += dist(run[i - 1], run[i]);
  if (len < 0.25) return '';
  const every = Math.max(1, Math.floor(run.length / 14));
  const pts = run.filter((_, i) => i % every === 0 || i === run.length - 1);
  return pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(3)} ${p.y.toFixed(3)}`).join('');
}

/** O risco final, rápido e reto, que "puxa" o desenho. */
function pullScore(samples: Sample[]) {
  if (samples.length < 4) return 0;
  const end = samples.length - 1;
  const start = pullStart(samples);
  const a = samples[start];
  const b = samples[end];
  let len = 0;
  for (let i = start + 1; i <= end; i++) len += dist(samples[i - 1], samples[i]);
  if (len < 0.15) return 0;
  const straight = dist(a, b) / len;
  const dx = Math.abs(b.x - a.x), dy = Math.abs(b.y - a.y);
  const vertical = clamp(1 - dx / Math.max(0.001, dy) / 0.6);
  // Tem de começar perto do meio do desenho e ir até perto da borda.
  const reach = clamp(Math.max(Math.hypot(b.x, b.y) - 0.35, 0) / 0.45);
  return clamp(straight) * vertical * clamp(len / 0.6) * (0.4 + 0.6 * reach);
}

/** Pontos onde o bico parou por um tempo (uma poça de leite se forma ali). */
export function dwellsOf(samples: Sample[]): { x: number; y: number; ms: number }[] {
  const out: { x: number; y: number; ms: number }[] = [];
  if (!samples.length) return out;
  let anchor = samples[0];
  let startT = samples[0].t;
  const close = (endT: number) => {
    if (endT - startT >= 350) out.push({ x: anchor.x, y: anchor.y, ms: endT - startT });
  };
  for (const s of samples) {
    if (dist(anchor, s) <= 0.1) continue;
    close(s.t);
    anchor = s;
    startT = s.t;
  }
  close(samples[samples.length - 1].t);
  return out;
}

function poolsScore(samples: Sample[], pattern: PatternId) {
  const pools = dwellsOf(samples);
  if (pattern === 'heart') return pools.length === 0 ? 0 : clamp(1 - (pools.length - 1) * 0.35);
  if (pattern === 'tulip') {
    const countScore = clamp(1 - Math.abs(pools.length - 3) / 3);
    // uma pilha reta: cada poça seguinte na mesma direção vertical, perto do eixo
    let aligned = 1;
    for (let i = 1; i < pools.length; i++) {
      const dy = pools[i].y - pools[i - 1].y;
      const dir = pools[1].y - pools[0].y;
      if (dy * dir <= 0 || Math.abs(pools[i].x) > 0.2) aligned -= 0.4;
    }
    return countScore * clamp(aligned);
  }
  return samples.length ? 1 : 0;
}

/** Vai e vem do bico (esquerda e direita) com amplitude suficiente, no trecho do meio do despejo. */
function wiggleCount(samples: Sample[]) {
  let dir = 0, lastExtreme = samples[0]?.x ?? 0, n = 0;
  for (const s of samples) {
    if (dir >= 0 && s.x < lastExtreme - 0.1) {
      if (dir === 1) n++;
      dir = -1;
      lastExtreme = s.x;
    } else if (dir <= 0 && s.x > lastExtreme + 0.1) {
      if (dir === -1) n++;
      dir = 1;
      lastExtreme = s.x;
    } else if ((dir === 1 && s.x > lastExtreme) || (dir === -1 && s.x < lastExtreme)) lastExtreme = s.x;
  }
  return n;
}

function wiggleScore(samples: Sample[], pattern: PatternId) {
  if (pattern !== 'rosetta') return 1;
  const n = wiggleCount(samples);
  return clamp(n / 6);
}

const WEIGHTS: Record<PatternId, Parts> = {
  heart: { size: 0.22, center: 0.2, symmetry: 0.2, pull: 0.3, pools: 0.08, wiggle: 0 },
  tulip: { size: 0.15, center: 0.15, symmetry: 0.15, pull: 0.2, pools: 0.35, wiggle: 0 },
  rosetta: { size: 0.15, center: 0.13, symmetry: 0.15, pull: 0.15, pools: 0, wiggle: 0.42 },
};

export function scoreLatte(pattern: PatternId, samples: Sample[], deposits: Deposit[]): Result {
  const zero: Parts = { size: 0, center: 0, symmetry: 0, pull: 0, pools: 0, wiggle: 0 };
  if (deposits.length < 6) return { score: 0, parts: zero, tip: 'empty', stars: 0 };
  const g = rasterize(deposits);
  const cov = coverage(g);
  const [lo, hi] = TARGET_COVER[pattern];
  const size = cov < lo ? clamp(cov / lo) : cov > hi ? clamp(1 - (cov - hi) / (1 - hi) / 0.8) : 1;
  const parts: Parts = {
    size,
    center: centerScore(g),
    symmetry: symmetryScore(g),
    pull: pullScore(samples),
    pools: poolsScore(samples, pattern),
    wiggle: wiggleScore(samples, pattern),
  };
  const w = WEIGHTS[pattern];
  let total = 0, wsum = 0;
  (Object.keys(w) as (keyof Parts)[]).forEach((k) => {
    total += parts[k] * w[k];
    wsum += w[k];
  });
  const score = Math.round((total / wsum) * 100);
  // A dica vai para a parte mais fraca entre as que importam neste desenho.
  let worst: keyof Parts = 'size';
  let worstVal = 2;
  (Object.keys(w) as (keyof Parts)[]).forEach((k) => {
    if (w[k] > 0 && parts[k] < worstVal) {
      worst = k;
      worstVal = parts[k];
    }
  });
  let tip: TipKey = 'great';
  if (score < 85) tip = worst === 'size' ? (cov < lo ? 'small' : 'big') : worst;
  const stars = score >= 85 ? 3 : score >= 65 ? 2 : score >= 40 ? 1 : 0;
  return { score, parts, tip, stars };
}

/** Contornos de referência ("guia") para desenhar sob o dedo, em unidades do copo. */
export const GUIDE: Record<PatternId, string> = {
  heart: 'M 0 -0.62 C -0.55 -0.95 -0.62 -0.15 0 0.2 C 0.62 -0.15 0.55 -0.95 0 -0.62 Z M 0 0.2 L 0 0.78',
  tulip: 'M 0 -0.72 C -0.22 -0.72 -0.24 -0.5 0 -0.45 C -0.28 -0.4 -0.3 -0.15 0 -0.1 C -0.34 -0.05 -0.36 0.22 0 0.3 C 0.36 0.22 0.34 -0.05 0 -0.1 C 0.3 -0.15 0.28 -0.4 0 -0.45 C 0.24 -0.5 0.22 -0.72 0 -0.72 Z M 0 -0.72 L 0 0.78',
  rosetta: 'M 0 -0.7 L 0 0.72 M -0.3 -0.55 L 0.3 -0.45 M 0.3 -0.3 L -0.32 -0.2 M -0.32 -0.05 L 0.32 0.05 M 0.3 0.2 L -0.28 0.3 M -0.26 0.42 L 0.24 0.5',
};

/** Um círculo de leite em sintaxe de caminho SVG. */
export function depositPart(c: Deposit): string {
  const x = +c.x.toFixed(3), y = +c.y.toFixed(3), r = +c.r.toFixed(3);
  return `M${(x - r).toFixed(3)} ${y}a${r} ${r} 0 1 0 ${(2 * r).toFixed(3)} 0a${r} ${r} 0 1 0 ${(-2 * r).toFixed(3)} 0`;
}

/** Caminho SVG com todos os círculos de leite (um só elemento, para a tela ficar leve). */
export function depositsPath(deps: Deposit[]): string {
  return deps.map(depositPart).join('');
}
