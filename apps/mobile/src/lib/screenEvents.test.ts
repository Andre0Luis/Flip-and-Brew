import test from 'node:test';
import assert from 'node:assert/strict';
import { SCREEN, daysFromEvents, type ScreenEvent } from './screenEvents';

const at = (day: number, h: number, m = 0) => new Date(2025, 9, day, h, m).getTime();
const NOW = at(15, 10);
const H = 3_600_000;

const use = (day: number, h: number, min: number): ScreenEvent[] => [
  { t: at(day, h), k: SCREEN.on },
  { t: at(day, h), k: SCREEN.keyguardHidden },
  { t: at(day, h, min), k: SCREEN.off },
  { t: at(day, h, min) + 100, k: SCREEN.keyguardShown },
];

test('manhã sem tocar no celular: o dia conta e não tem tela', () => {
  const days = daysFromEvents(use(14, 22, 30), 2, NOW);
  assert.equal(days[1].tracked, true);
  assert.equal(days[1].screenMs, 0);
  assert.equal(days[1].unlocks, 0);
});

test('dia inteiro sem tocar no celular também conta', () => {
  const days = daysFromEvents([...use(12, 21, 10), ...use(14, 9, 10)], 3, NOW);
  assert.equal(days[0].dayStart, at(13, 0));
  assert.equal(days[0].tracked, true);
  assert.equal(days[0].screenMs, 0);
});

test('tela ligada ainda bloqueada não conta como uso', () => {
  const events: ScreenEvent[] = [
    ...use(14, 23, 5),
    { t: at(15, 7), k: SCREEN.on },
    { t: at(15, 7, 4), k: SCREEN.off },
    { t: at(15, 8), k: SCREEN.on },
    { t: at(15, 8, 1), k: SCREEN.keyguardHidden },
    { t: at(15, 8, 21), k: SCREEN.off },
  ];
  const today = daysFromEvents(events, 2, NOW)[1];
  assert.equal(today.screenMs, 20 * 60_000);
  assert.equal(today.unlocks, 1);
  assert.equal(today.locks, 2);
});

test('uso que atravessa a meia-noite é dividido entre os dias', () => {
  const events: ScreenEvent[] = [...use(12, 8, 1), { t: at(13, 23), k: SCREEN.on }, { t: at(13, 23), k: SCREEN.keyguardHidden }, { t: at(14, 1), k: SCREEN.off }];
  const days = daysFromEvents(events, 3, NOW);
  assert.equal(days[0].screenMs, H);
  assert.equal(days[1].screenMs, H);
});

test('uso em andamento conta até agora', () => {
  const events: ScreenEvent[] = [...use(14, 8, 1), { t: at(15, 9), k: SCREEN.on }, { t: at(15, 9), k: SCREEN.keyguardHidden }];
  assert.equal(daysFromEvents(events, 2, NOW)[1].screenMs, H);
});

test('aparelho desligado sem avisar não vira tempo de tela', () => {
  const events: ScreenEvent[] = [...use(14, 8, 1), { t: at(14, 22), k: SCREEN.on }, { t: at(14, 22), k: SCREEN.keyguardHidden }, { t: at(15, 7), k: SCREEN.startup }];
  const days = daysFromEvents(events, 2, NOW);
  assert.equal(days[0].screenMs, 60_000);
  assert.equal(days[1].screenMs, 0);
});

test('o dia mais antigo, já podado pelo sistema, não é considerado', () => {
  const days = daysFromEvents(use(14, 15, 10), 2, NOW);
  assert.equal(days[0].tracked, false);
  assert.equal(days[1].tracked, true);
});

test('sem eventos de tela nada é considerado', () => {
  assert.deepEqual(daysFromEvents([], 3, NOW).map((d) => d.tracked), [false, false, false]);
});
