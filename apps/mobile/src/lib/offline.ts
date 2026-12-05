// Registro do tempo offline: copos mais o tempo com o celular bloqueado, dia a dia (ADR-0033). Puro, testado em Node.
import { normalizeSleep } from './passive';
import { dayKey, minutesByDay } from './stats';
import { hasData, type UsageDay } from './usage';
import { isoWeekOf, weekStart } from './week';
import type { Session } from '@/store/types';

/** A última leitura do sistema para um dia. O Android guarda poucos dias, então o app guarda o próprio registro. */
export type OfflineEntry = { dayStart: number; /** até quando a leitura vale: o fim do dia, ou o instante lido */ until: number; screenMin: number; unlocks: number };
export type OfflineLog = Record<string, OfflineEntry>;

export const OFFLINE_KEEP_DAYS = 35;
/** No ranking o sono descontado nunca é menor que isto, para ninguém subir só diminuindo o ajuste. */
export const MIN_RANK_SLEEP = 360;

const nextMidnight = (ms: number) => {
  const d = new Date(ms);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1).getTime();
};

/** Junta uma leitura ao registro. Uma leitura nunca diminui a tela já vista num dia. Sem mudança, devolve o mesmo objeto. */
export function recordUsage(log: OfflineLog, days: UsageDay[], now: number): OfflineLog {
  const out = { ...log };
  let changed = false;
  for (const d of days) {
    if (!hasData(d) || d.dayStart > now) continue;
    const key = dayKey(d.dayStart);
    const prev = out[key];
    const next: OfflineEntry = {
      dayStart: d.dayStart,
      until: Math.max(prev?.until ?? 0, Math.min(now, nextMidnight(d.dayStart))),
      screenMin: Math.max(prev?.screenMin ?? 0, Math.round(d.screenMs / 60_000)),
      unlocks: Math.max(prev?.unlocks ?? 0, d.unlocks),
    };
    if (prev && prev.until === next.until && prev.screenMin === next.screenMin && prev.unlocks === next.unlocks) continue;
    out[key] = next;
    changed = true;
  }
  if (!changed) return log;
  const keys = Object.keys(out).sort();
  for (const k of keys.slice(0, Math.max(0, keys.length - OFFLINE_KEEP_DAYS))) delete out[k];
  return out;
}

/** Minutos offline automáticos de um dia: o que passou, menos a tela em uso, o sono e os copos (que contam à parte). */
export function autoMinutes(e: OfflineEntry | undefined, sleepMin: number, cupMin: number): number {
  if (!e) return 0;
  return Math.max(0, Math.round((e.until - e.dayStart) / 60_000 - e.screenMin - normalizeSleep(sleepMin) - cupMin));
}

export type OfflineDay = {
  key: string;
  dayStart: number;
  cupMin: number;
  autoMin: number;
  totalMin: number;
  /** há leitura do sistema neste dia */
  read: boolean;
  screenMin: number;
  unlocks: number;
};

export type OfflineOptions = { sleepMin: number; includeAuto: boolean };

/** Os últimos `n` dias, do mais antigo ao de hoje. */
export function offlineDays(sessions: Session[], log: OfflineLog, o: OfflineOptions, n: number, now: number): OfflineDay[] {
  const cups = minutesByDay(sessions);
  const today = new Date(now);
  return Array.from({ length: n }, (_, i) => {
    const dayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate() - (n - 1 - i)).getTime();
    const key = dayKey(dayStart);
    const e = log[key];
    const cupMin = Math.round(cups[key] ?? 0);
    const autoMin = o.includeAuto ? autoMinutes(e, o.sleepMin, cupMin) : 0;
    return { key, dayStart, cupMin, autoMin, totalMin: cupMin + autoMin, read: !!e, screenMin: e?.screenMin ?? 0, unlocks: e?.unlocks ?? 0 };
  });
}

export const offlineToday = (sessions: Session[], log: OfflineLog, o: OfflineOptions, now: number): OfflineDay => offlineDays(sessions, log, o, 1, now)[0];

export type WeekOffline = { week: string; offlineMinutes: number; cups: number; autoMinutes: number };

/** Os totais que vão para o ranking: segunda 00:00 (hora local) até agora, com os copos e o tempo automático. */
export function weekOffline(sessions: Session[], log: OfflineLog, o: OfflineOptions, now: number): WeekOffline {
  const start = weekStart(now);
  const inWeek = sessions.filter((s) => s.startedAt >= start && s.startedAt <= now);
  const cupMin = inWeek.reduce((a, s) => a + Math.max(0, s.elapsedMs), 0) / 60_000;
  const nDays = ((new Date(now).getDay() + 6) % 7) + 1;
  const auto = offlineDays(sessions, log, { ...o, sleepMin: Math.max(o.sleepMin, MIN_RANK_SLEEP) }, nDays, now).reduce((a, d) => a + d.autoMin, 0);
  return {
    week: isoWeekOf(now),
    offlineMinutes: Math.min(7 * 24 * 60, Math.round(cupMin) + auto),
    cups: Math.min(1000, inWeek.filter((s) => s.status === 'done').length),
    autoMinutes: auto,
  };
}
