import { PanResponder, type PanResponderInstance } from 'react-native';
import * as Haptics from 'expo-haptics';
import { MAX_POUR_SEC, milkPath, newPour, pourStep, scoreLatte, type PatternId, type Result } from './latte';
import { cueOf, type DemoStepId } from './latteDemo';

export type PourStatus = 'idle' | 'pouring' | 'done' | 'empty';

export type GestureConfig = { size: number; pattern: PatternId };
export type GestureHandlers = {
  onStatus: (s: PourStatus) => void;
  onMilk: (path: string) => void;
  onLeft: (fraction: number) => void;
  /** o próximo gesto, quando muda */
  onCue: (step: DemoStepId) => void;
  /** a nota e o desenho que ficou no copo */
  onDone: (r: Result, milk: string) => void;
};

/**
 * Liga o dedo do usuário ao despejo (lib/latte.ts). Vive fora do componente porque guarda estado mutável
 * (amostras, relógio) e o React Compiler não aceita isso durante a renderização.
 * Quem despeja é um relógio de 33 ms, com o dedo parado ou andando: as amostras saem num ritmo só, como no tutorial,
 * e o movimento do dedo só atualiza a posição.
 */
export function createLatteGesture(handlers: GestureHandlers, initial: GestureConfig) {
  const cfg = { ...initial };
  let status: PourStatus = 'idle';
  const pour = newPour();
  let path = '';
  let cue: DemoStepId | null = null;
  let last = { x: 0, y: 0 };
  let timer: ReturnType<typeof setInterval> | null = null;
  let live = { ...handlers };

  const is = (s: PourStatus) => status === s;
  const setStatus = (s: PourStatus) => {
    status = s;
    live.onStatus(s);
  };
  const stop = () => {
    if (timer) clearInterval(timer);
    timer = null;
  };
  const finish = (s: PourStatus) => {
    stop();
    setStatus(s);
    const result = scoreLatte(cfg.pattern, pour);
    Haptics.notificationAsync(result.stars >= 2 ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Warning).catch(() => {});
    live.onDone(result, path);
  };
  const push = (x: number, y: number) => {
    if (pourStep(pour, { x, y, t: Date.now() })) {
      path = milkPath(pour);
      live.onMilk(path);
    }
    const next = cueOf(cfg.pattern, pour);
    if (next !== cue) {
      cue = next;
      live.onCue(next);
    }
    live.onLeft(Math.max(0, 1 - pour.poured / MAX_POUR_SEC));
    if (pour.poured > MAX_POUR_SEC) finish('empty');
  };
  const at = (lx: number, ly: number) => ({ x: (lx / cfg.size) * 2.6 - 1.3, y: (ly / cfg.size) * 2.6 - 1.3 });

  const pan: PanResponderInstance = PanResponder.create({
    onStartShouldSetPanResponder: () => status === 'idle' || status === 'pouring',
    onMoveShouldSetPanResponder: () => status === 'pouring',
    onPanResponderGrant: (e) => {
      if (status !== 'idle') return;
      last = at(e.nativeEvent.locationX, e.nativeEvent.locationY);
      setStatus('pouring');
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
      push(last.x, last.y);
      if (is('pouring')) timer = setInterval(() => push(last.x, last.y), 33);
    },
    onPanResponderMove: (e) => {
      if (status !== 'pouring') return;
      last = at(e.nativeEvent.locationX, e.nativeEvent.locationY);
    },
    onPanResponderRelease: () => {
      // O fim de uma puxada rápida cai entre dois toques do relógio.
      if (is('pouring')) push(last.x, last.y);
      if (is('pouring')) finish('done');
    },
    // Enquanto despeja, o dedo é do copo: a rolagem da tela não pode tomar o toque quando o traço vai para baixo.
    onPanResponderTerminationRequest: () => status !== 'pouring',
    onPanResponderTerminate: () => {
      if (status === 'pouring') finish('done');
    },
  });

  return {
    panHandlers: pan.panHandlers,
    /** Atualiza o tamanho, o desenho e as funções de retorno sem recriar o gesto. */
    update: (c: Partial<GestureConfig>, h?: GestureHandlers) => {
      Object.assign(cfg, c);
      if (h) live = { ...h };
    },
    dispose: stop,
  };
}
