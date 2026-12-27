// Tutorial acompanhado de latte art: um despejo de exemplo, roteirizado, que passa pelo mesmo simulador do treino.
// Funções puras, sem React: a tela só escolhe o instante e desenha o que sai daqui.
import { MAX_POUR_SEC, dwellsOf, milkPath, newPour, pourStep, pullOf, scoreLatte, type PatternId, type Point, type Pour, type Result, type Sample } from './latte';

/** Quadros por segundo do roteiro (o mesmo ritmo do relógio do gesto). */
export const DEMO_DT = 33;

/** Cada passo tem uma chave de texto (`latte.demo.<desenho>.<passo>`). */
export type DemoStepId = 'start' | 'grow' | 'pull' | 'pool1' | 'pool2' | 'pool3' | 'base' | 'wiggle';

type Seg = { step: DemoStepId; ms: number; at: (u: number) => { x: number; y: number } };
const hold = (step: DemoStepId, ms: number, x: number, y: number): Seg => ({ step, ms, at: () => ({ x, y }) });
const line = (step: DemoStepId, ms: number, x0: number, y0: number, x1: number, y1: number): Seg => ({
  step,
  ms,
  at: (u) => ({ x: x0 + (x1 - x0) * u, y: y0 + (y1 - y0) * u }),
});
/** O balanço começa largo e vai fechando: as folhas de baixo são as maiores. */
const sway = (step: DemoStepId, ms: number, amp0: number, amp1: number, cycles: number, y0: number, y1: number): Seg => ({
  step,
  ms,
  at: (u) => ({ x: (amp0 + (amp1 - amp0) * u) * Math.sin(u * cycles * 2 * Math.PI), y: y0 + (y1 - y0) * u }),
});

/** Roteiro de cada desenho. y cresce para baixo (para perto de quem segura a xícara). */
const SCRIPTS: Record<PatternId, Seg[]> = {
  heart: [hold('start', 600, 0, -0.3), hold('grow', 1700, 0, -0.3), line('pull', 500, 0, -0.3, 0, 0.85)],
  tulip: [
    hold('pool1', 1100, 0, 0.12),
    line('pool2', 150, 0, 0.12, 0, -0.2),
    hold('pool2', 900, 0, -0.2),
    line('pool3', 150, 0, -0.2, 0, -0.52),
    hold('pool3', 700, 0, -0.52),
    line('pull', 500, 0, -0.52, 0, 0.85),
  ],
  rosetta: [hold('base', 300, 0, 0.25), sway('wiggle', 3000, 0.32, 0.15, 5, 0.25, -0.55), hold('wiggle', 250, 0, -0.55), line('pull', 500, 0, -0.55, 0, 0.85)],
};

export type DemoStep = { id: DemoStepId; /** início do passo, em ms */ at: number };

export type Demo = {
  pattern: PatternId;
  samples: Sample[];
  /** passo de cada amostra (índice em `steps`) */
  stepOf: number[];
  steps: DemoStep[];
  /** o leite no copo depois da amostra i (caminho SVG em milésimos) e o que sobra na jarra (0 a 1) */
  at: (i: number) => { milk: string; left: number };
  /** nota do exemplo */
  result: () => Result;
  /** duração total, em ms */
  total: number;
};

/** Monta o tutorial de um desenho: as amostras do roteiro e o leite que cada uma deixa. */
export function buildDemo(pattern: PatternId): Demo {
  const samples: Sample[] = [];
  const stepOf: number[] = [];
  const steps: DemoStep[] = [];
  let t = 0;
  for (const s of SCRIPTS[pattern]) {
    const n = Math.max(1, Math.round(s.ms / DEMO_DT));
    // O primeiro ponto de cada trecho repete o último do anterior; só o primeiro trecho o inclui.
    const from = samples.length ? 1 : 0;
    if (steps[steps.length - 1]?.id !== s.step) steps.push({ id: s.step, at: t + from * DEMO_DT });
    for (let i = from; i <= n; i++) {
      samples.push({ ...s.at(i / n), t: t + i * DEMO_DT });
      stepOf.push(steps.length - 1);
    }
    t += n * DEMO_DT;
  }
  // O leite é calculado conforme o vídeo avança e fica guardado, para abrir a tela sem espera e poder voltar.
  const pour: Pour = newPour();
  const frames: { milk: string; left: number }[] = [];
  const at = (i: number) => {
    while (frames.length <= i) {
      pourStep(pour, samples[frames.length]);
      frames.push({ milk: milkPath(pour), left: Math.max(0, 1 - pour.poured / MAX_POUR_SEC) });
    }
    return frames[i];
  };
  return {
    pattern,
    samples,
    stepOf,
    steps,
    at,
    result: () => {
      at(samples.length - 1);
      return scoreLatte(pattern, pour);
    },
    total: t,
  };
}

/** Última amostra já despejada no instante `ms` (-1 antes de começar). */
export function sampleAt(demo: Demo, ms: number): number {
  const s = demo.samples;
  if (!s.length || ms < s[0].t) return -1;
  let lo = 0, hi = s.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (s[mid].t <= ms) lo = mid;
    else hi = mid - 1;
  }
  return lo;
}

export type DemoFrame = {
  /** índice do passo atual em `demo.steps` */
  step: number;
  milk: string;
  /** posição do bico da jarra, ou null quando o despejo acabou */
  spout: { x: number; y: number } | null;
  left: number;
  done: boolean;
};

/** O que a tela mostra no instante `ms` do tutorial. */
export function frameAt(demo: Demo, ms: number): DemoFrame {
  const i = sampleAt(demo, ms);
  const done = ms >= demo.total;
  if (i < 0) return { step: 0, milk: '', spout: null, left: 1, done: false };
  const s = demo.samples[i];
  return {
    step: demo.stepOf[i],
    milk: demo.at(i).milk,
    spout: done ? null : { x: s.x, y: s.y },
    left: demo.at(i).left,
    done,
  };
}

/** Um gesto do guia: segurar num ponto, ou andar por uma linha. `steps` diz em quais passos ele é a vez. */
export type GuideMark = { kind: 'hold'; at: Point; steps: DemoStepId[] } | { kind: 'sway' | 'pull'; path: Point[]; steps: DemoStepId[] };

/** O guia mostra o gesto (onde segurar, por onde balançar, para onde puxar), nunca o contorno do desenho. */
export function guideMarks(pattern: PatternId): GuideMark[] {
  const marks: GuideMark[] = [];
  for (const s of SCRIPTS[pattern]) {
    const a = s.at(0), b = s.at(1), mid = s.at(0.13);
    if (s.step === 'pull') marks.push({ kind: 'pull', path: [a, b], steps: ['pull'] });
    else if (Math.abs(mid.x - a.x) > 0.05) marks.push({ kind: 'sway', path: Array.from({ length: 81 }, (_, i) => s.at(i / 80)), steps: ['base', 'wiggle'] });
    else if (a.y === b.y && pattern !== 'rosetta') {
      const same = marks.find((m) => m.kind === 'hold' && m.at.y === a.y);
      if (same) same.steps.push(s.step);
      else marks.push({ kind: 'hold', at: a, steps: [s.step] });
    }
  }
  return marks;
}

/** Durante o treino, qual é o próximo gesto. A tela mostra a mesma legenda do tutorial e acende essa parte do guia. */
export function cueOf(pattern: PatternId, { samples, poured }: Pour): DemoStepId {
  const pull = pullOf(samples);
  if (pull && !pull.up) return 'pull';
  if (pattern === 'heart') return poured < 0.6 ? 'start' : poured < 2.2 ? 'grow' : 'pull';
  if (pattern === 'rosetta') {
    // O ponto mais alto a que o dedo chegou: descer na puxada não volta a dica para o balanço.
    const top = Math.min(...samples.map((s) => s.y));
    return poured < 0.3 ? 'base' : top > -0.45 ? 'wiggle' : 'pull';
  }
  const pools = dwellsOf(samples);
  const full = pools.filter((p) => p.ms >= 650).length;
  return full === 0 ? 'pool1' : full === 1 ? 'pool2' : full === 2 ? 'pool3' : 'pull';
}
