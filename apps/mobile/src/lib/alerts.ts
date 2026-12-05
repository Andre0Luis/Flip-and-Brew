// Regras dos avisos de uso, do resumo do dia, do copo fixo e da comunidade (ADR-0033). Puras, testadas em Node.
import { dayKey } from './stats';

export const UNLOCK_ALERT = 100;
export const REPORT_HOUR = 20;
/** Quantos resumos ficam agendados à frente, para o aviso sair mesmo sem o app rodar no dia. */
export const REPORT_DAYS = 7;
export const REPORT_PREFIX = 'report-';
/** Números mais velhos que isto na hora do aviso não valem a pena: sai o texto geral. */
export const REPORT_FRESH_MS = 4 * 3_600_000;

export function shouldAlertUnlocks(i: { enabled: boolean; unlocks: number; alertedDay: string | null; now: number }): boolean {
  return i.enabled && i.unlocks >= UNLOCK_ALERT && i.alertedDay !== dayKey(i.now);
}

export type DayStats = { offlineMin: number; cups: number; /** ausente sem a leitura do sistema */ screenMin?: number; /** ausente no iPhone */ unlocks?: number };
export type ReportPlan = { id: string; at: number; /** `null`: texto geral, sem números */ stats: DayStats | null; /** instante da leitura dos números */ readAt: number };

/** Os resumos das próximas noites. Só o de hoje leva números, e só se a leitura for recente. */
export function planDayReports(i: { now: number; enabled: boolean; today: DayStats }): ReportPlan[] {
  if (!i.enabled) return [];
  const out: ReportPlan[] = [];
  const base = new Date(i.now);
  for (let d = 0; d < REPORT_DAYS; d++) {
    const at = new Date(base.getFullYear(), base.getMonth(), base.getDate() + d, REPORT_HOUR).getTime();
    if (at <= i.now) continue;
    out.push({ id: `${REPORT_PREFIX}${dayKey(at)}`, at, stats: d === 0 && at - i.now <= REPORT_FRESH_MS ? i.today : null, readAt: i.now });
  }
  return out;
}

export type CupNotice = { kind: 'brew'; pct: number; startedAt: number; targetMs: number } | { kind: 'day'; pct: number; doneMin: number; goalMin: number };

/** O que o aviso fixo mostra: o copo em andamento ou, sem copo, o tempo offline de hoje contra a meta. */
export function cupNotice(i: { now: number; active: { startedAt: number; targetMs: number } | null; offlineMin: number; goalMin: number }): CupNotice {
  if (i.active) {
    const { startedAt, targetMs } = i.active;
    return { kind: 'brew', pct: Math.round(Math.min(1, Math.max(0, (i.now - startedAt) / targetMs)) * 100), startedAt, targetMs };
  }
  const goal = Math.max(1, i.goalMin);
  return { kind: 'day', pct: Math.round(Math.min(1, i.offlineMin / goal) * 100), doneMin: Math.round(i.offlineMin), goalMin: i.goalMin };
}

export type CommunityItem = { kind: 'like' | 'comment'; createdAt: string; read: boolean };
export type CommunityAlert = { likes: number; comments: number };

/**
 * Curtidas e comentários não lidos mais novos que `since`. Devolve também o novo marco. Na primeira vez (`since` nulo)
 * só marca, para não avisar de coisa antiga. O aviso nunca diz quem foi.
 */
export function communityAlert(items: CommunityItem[], since: string | null, now: number): { alert: CommunityAlert | null; since: string } {
  const newest = items.reduce((a, n) => (n.createdAt > a ? n.createdAt : a), '');
  if (since === null) return { alert: null, since: newest || new Date(now).toISOString() };
  const fresh = items.filter((n) => !n.read && n.createdAt > since);
  const alert = fresh.length ? { likes: fresh.filter((n) => n.kind === 'like').length, comments: fresh.filter((n) => n.kind === 'comment').length } : null;
  return { alert, since: newest > since ? newest : since };
}
