// Tutorial acompanhado de latte art: um despejo de exemplo, roteirizado, que passa pelo mesmo simulador do treino.
// Funções puras, sem React: a tela só escolhe o instante e desenha o que sai daqui.
import { MAX_POUR_SEC, depositPart, newPour, pourStep, pullPath, scoreLatte, type PatternId, type Result, type Sample } from './latte';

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
const sway = (step: DemoStepId, ms: number, amp: number, cycles: number, y0: number, y1: number): Seg => ({
  step,
  ms,
  at: (u) => ({ x: amp * Math.sin(u * cycles * 2 * Math.PI), y: y0 + (y1 - y0) * u }),
});

/** Roteiro de cada desenho. y cresce para baixo (para perto de quem segura a xícara). */
const SCRIPTS: Record<PatternId, Seg[]> = {
  heart: [hold('start', 500, 0, -0.25), hold('grow', 1300, 0, -0.25), line('pull', 450, 0, -0.25, 0, 0.85)],
  tulip: [
    hold('pool1', 900, 0, 0.35),
    line('pool2', 150, 0, 0.35, 0, 0),
    hold('pool2', 700, 0, 0),
    line('pool3', 150, 0, 0, 0, -0.3),
    hold('pool3', 600, 0, -0.3),
    line('pull', 450, 0, -0.3, 0, 0.85),
  ],
  rosetta: [hold('base', 500, 0, 0.55), sway('wiggle', 2600, 0.28, 7, 0.55, -0.35), line('pull', 450, 0, -0.35, 0, 0.85)],
};

export type DemoStep = { id: DemoStepId; /** início do passo, em ms */ at: number };

export type Demo = {
  pattern: PatternId;
  samples: Sample[];
  /** passo de cada amostra (índice em `steps`) */
  stepOf: number[];
  steps: DemoStep[];
  /** caminho SVG do leite inteiro; `milkLen[i]` diz até onde ele vai depois da amostra i */
  milk: string;
  milkLen: number[];
  /** leite que sobra na jarra depois de cada amostra (0 a 1) */
  left: number[];
  /** o corte da puxada e a nota, que aparecem no fim */
  cut: string;
  result: Result;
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
  const pour = newPour();
  let milk = '';
  const milkLen: number[] = [];
  const left: number[] = [];
  for (const s of samples) {
    for (const d of pourStep(pour, s)) milk += depositPart(d);
    milkLen.push(milk.length);
    left.push(Math.max(0, 1 - pour.poured / MAX_POUR_SEC));
  }
  return {
    pattern,
    samples,
    stepOf,
    steps,
    milk,
    milkLen,
    left,
    cut: pullPath(pour.samples),
    result: scoreLatte(pattern, pour.samples, pour.deposits),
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
  cut: string;
  done: boolean;
};

/** O que a tela mostra no instante `ms` do tutorial. */
export function frameAt(demo: Demo, ms: number): DemoFrame {
  const i = sampleAt(demo, ms);
  const done = ms >= demo.total;
  if (i < 0) return { step: 0, milk: '', spout: null, left: 1, cut: '', done: false };
  const s = demo.samples[i];
  return {
    step: demo.stepOf[i],
    milk: demo.milk.slice(0, demo.milkLen[i]),
    spout: done ? null : { x: s.x, y: s.y },
    left: demo.left[i],
    cut: done ? demo.cut : '',
    done,
  };
}
