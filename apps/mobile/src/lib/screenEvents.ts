// Conta o uso do dia a partir dos eventos de tela do Android. Função pura, testada em Node (ADR-0033).
import type { UsageDay } from './usage';

/** Códigos de `UsageEvents.Event` do Android que o módulo `usage-stats` devolve. */
export const SCREEN = { on: 15, off: 16, keyguardShown: 17, keyguardHidden: 18, shutdown: 26, startup: 27 } as const;

export type ScreenEvent = { t: number; k: number };

const midnight = (ms: number, back = 0) => {
  const d = new Date(ms);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() - back).getTime();
};

/**
 * Um dia por entrada, do mais antigo ao de hoje. "Tela em uso" é tela ligada **e** destravada: olhar a hora ou uma
 * notificação na tela de bloqueio continua contando como tempo offline. Aparelhos sem bloqueio não mandam os eventos
 * de bloqueio, e aí vale a tela ligada.
 *
 * `tracked` diz que o sistema cobre o dia inteiro: há evento de tela anterior à meia-noite dele. Assim um dia em que
 * a pessoa nem tocou no celular conta, e o dia mais antigo (já podado pelo Android) fica de fora.
 */
export function daysFromEvents(events: ScreenEvent[], nDays: number, now: number): UsageDay[] {
  const list = [...events].filter((e) => e.t <= now).sort((a, b) => a.t - b.t);
  const starts = Array.from({ length: nDays }, (_, i) => midnight(now, nDays - 1 - i));
  const ends = starts.map((_, i) => (i + 1 < nDays ? starts[i + 1] : now));
  const days: UsageDay[] = starts.map((dayStart) => ({ dayStart, unlocks: 0, locks: 0, screenMs: 0, tracked: false }));
  const indexOf = (t: number) => {
    for (let i = nDays - 1; i >= 0; i--) if (t >= starts[i]) return i;
    return -1;
  };
  const addUse = (from: number, to: number) => {
    for (let i = 0; i < nDays; i++) {
      const ms = Math.min(to, ends[i]) - Math.max(from, starts[i]);
      if (ms > 0) days[i].screenMs += ms;
    }
  };

  let screenOn = false;
  let locked = false;
  let last = 0;
  for (const e of list) {
    // Depois de religar, o intervalo desde o último evento é aparelho desligado, não uso.
    if (screenOn && !locked && e.k !== SCREEN.startup) addUse(last, e.t);
    last = e.t;
    const i = indexOf(e.t);
    if (e.k === SCREEN.on) screenOn = true;
    else if (e.k === SCREEN.off) {
      screenOn = false;
      if (i >= 0) days[i].locks++;
    } else if (e.k === SCREEN.keyguardShown) locked = true;
    else if (e.k === SCREEN.keyguardHidden) {
      locked = false;
      if (i >= 0) days[i].unlocks++;
    } else if (e.k === SCREEN.shutdown || e.k === SCREEN.startup) screenOn = false;
  }
  if (screenOn && !locked) addUse(last, now);

  const first = list.find((e) => e.k === SCREEN.on || e.k === SCREEN.off);
  if (first) for (const d of days) d.tracked = first.t <= d.dayStart;
  return days;
}
