import test from 'node:test';
import assert from 'node:assert/strict';
import { OFFLINE_KEEP_DAYS, autoMinutes, offlineDays, offlineToday, recordUsage, weekOffline, type OfflineLog } from './offline';
import { dayKey } from './stats';
import type { UsageDay } from './usage';
import type { Session } from '@/store/types';

const at = (day: number, h = 0, m = 0) => new Date(2025, 9, day, h, m).getTime();
/** quarta-feira, 15/10/2025, 10h */
const NOW = at(15, 10);
const usage = (day: number, screenMin: number, unlocks = 0, tracked = true): UsageDay => ({ dayStart: at(day), unlocks, locks: unlocks, screenMs: screenMin * 60_000, tracked });
const cup = (day: number, h: number, min: number, status: 'done' | 'interrupted' = 'done') => ({ id: `s${day}${h}`, startedAt: at(day, h), elapsedMs: min * 60_000, status }) as Session;
const OPT = { sleepMin: 360, includeAuto: true };

test('a manhã sem abrir o celular conta, depois do sono', () => {
  const log = recordUsage({}, [usage(15, 0)], NOW);
  assert.equal(offlineToday([], log, OPT, NOW).autoMin, 240);
});

test('dia terminado: 24 h menos a tela, o sono e os copos', () => {
  const log = recordUsage({}, [usage(14, 180)], NOW);
  const [y] = offlineDays([cup(14, 9, 60)], log, OPT, 2, NOW);
  assert.equal(y.cupMin, 60);
  assert.equal(y.autoMin, 1440 - 180 - 360 - 60);
  assert.equal(y.totalMin, 1440 - 180 - 360);
});

test('sem leitura do sistema ou desligado, só os copos contam', () => {
  const log = recordUsage({}, [usage(14, 180)], NOW);
  assert.equal(offlineDays([cup(13, 9, 30)], log, OPT, 3, NOW)[0].totalMin, 30);
  assert.equal(offlineDays([cup(14, 9, 30)], log, { ...OPT, includeAuto: false }, 2, NOW)[0].totalMin, 30);
});

test('dia sem cobertura do sistema não entra no registro', () => {
  assert.deepEqual(recordUsage({}, [usage(14, 0, 0, false)], NOW), {});
});

test('releitura menor não diminui a tela vista, e sem mudança devolve o mesmo registro', () => {
  const log = recordUsage({}, [usage(14, 200, 30)], NOW);
  assert.equal(recordUsage(log, [usage(14, 50, 5)], NOW), log);
});

test('o registro guarda só os dias recentes', () => {
  let log: OfflineLog = {};
  for (let i = 0; i < OFFLINE_KEEP_DAYS + 5; i++) {
    const d = new Date(2025, 0, 1 + i);
    log = recordUsage(log, [{ dayStart: d.getTime(), unlocks: 1, locks: 1, screenMs: 0, tracked: true }], NOW);
  }
  assert.equal(Object.keys(log).length, OFFLINE_KEEP_DAYS);
  assert.equal(log[dayKey(new Date(2025, 0, 1).getTime())], undefined);
});

test('a semana soma copos e tempo automático desde segunda, sem o usuário fazer nada', () => {
  const log = recordUsage({}, [usage(12, 0), usage(13, 600), usage(14, 600), usage(15, 0)], NOW);
  const w = weekOffline([cup(13, 9, 60), cup(14, 9, 20, 'interrupted'), cup(12, 9, 99)], log, OPT, NOW);
  // domingo (12) fica fora. Segunda e terça: 1440 - 600 - 360 = 480 cada, já com o copo dentro. Quarta: 600 - 360 = 240.
  assert.equal(w.autoMinutes, 420 + 460 + 240);
  assert.equal(w.offlineMinutes, 480 + 480 + 240);
  assert.equal(w.cups, 1);
});

test('no ranking o sono descontado não fica abaixo de 6 h', () => {
  const log = recordUsage({}, [usage(15, 0)], NOW);
  assert.equal(weekOffline([], log, { ...OPT, sleepMin: 240 }, NOW).offlineMinutes, 240);
  assert.equal(weekOffline([], log, { ...OPT, sleepMin: 480 }, NOW).offlineMinutes, 120);
});

test('sem leitura, não há tempo automático', () => {
  assert.equal(autoMinutes(undefined, 360, 0), 0);
});
