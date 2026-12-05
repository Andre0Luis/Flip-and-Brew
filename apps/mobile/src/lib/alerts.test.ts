import test from 'node:test';
import assert from 'node:assert/strict';
import { REPORT_DAYS, communityAlert, cupNotice, planDayReports, shouldAlertUnlocks } from './alerts';

const at = (day: number, h: number, m = 0) => new Date(2025, 9, day, h, m).getTime();
const stats = { offlineMin: 200, cups: 2, screenMin: 90, unlocks: 40 };

test('aviso dos 100 desbloqueios uma vez por dia', () => {
  const base = { enabled: true, unlocks: 100, alertedDay: null, now: at(15, 12) };
  assert.equal(shouldAlertUnlocks(base), true);
  assert.equal(shouldAlertUnlocks({ ...base, unlocks: 99 }), false);
  assert.equal(shouldAlertUnlocks({ ...base, alertedDay: '2025-10-15' }), false);
  assert.equal(shouldAlertUnlocks({ ...base, alertedDay: '2025-10-14' }), true);
  assert.equal(shouldAlertUnlocks({ ...base, enabled: false }), false);
});

test('resumo às 20h: o de hoje com números se a leitura for recente', () => {
  const plan = planDayReports({ now: at(15, 18), enabled: true, today: stats });
  assert.equal(plan.length, REPORT_DAYS);
  assert.equal(plan[0].at, at(15, 20));
  assert.deepEqual(plan[0].stats, stats);
  assert.equal(plan[1].at, at(16, 20));
  assert.equal(plan[1].stats, null);
});

test('leitura de manhã sai com o texto geral; depois das 20h começa amanhã', () => {
  assert.equal(planDayReports({ now: at(15, 8), enabled: true, today: stats })[0].stats, null);
  assert.equal(planDayReports({ now: at(15, 21), enabled: true, today: stats })[0].at, at(16, 20));
  assert.deepEqual(planDayReports({ now: at(15, 8), enabled: false, today: stats }), []);
});

test('o aviso fixo mostra o copo em andamento ou o dia', () => {
  const brew = cupNotice({ now: at(15, 10, 15), active: { startedAt: at(15, 10), targetMs: 30 * 60_000 }, offlineMin: 10, goalMin: 120 });
  assert.equal(brew.kind, 'brew');
  assert.equal(brew.pct, 50);
  const day = cupNotice({ now: at(15, 10), active: null, offlineMin: 300, goalMin: 120 });
  assert.equal(day.kind, 'day');
  assert.equal(day.pct, 100);
});

test('comunidade: a primeira leitura só marca; depois avisa só o que é novo e não lido', () => {
  const items = [
    { kind: 'like' as const, createdAt: '2025-10-15T10:00:00.000Z', read: false },
    { kind: 'comment' as const, createdAt: '2025-10-15T11:00:00.000Z', read: false },
    { kind: 'like' as const, createdAt: '2025-10-15T12:00:00.000Z', read: true },
  ];
  const first = communityAlert(items, null, at(15, 12));
  assert.equal(first.alert, null);
  assert.equal(first.since, '2025-10-15T12:00:00.000Z');
  const next = communityAlert(items, '2025-10-15T10:30:00.000Z', at(15, 12));
  assert.deepEqual(next.alert, { likes: 0, comments: 1 });
  assert.equal(communityAlert(items, next.since, at(15, 13)).alert, null);
});
