// Guarda de moedas no backup (ADR-0030, etapa 1). Funções puras.
//
// As moedas ainda nascem no aparelho (ADR-0023). Por isso o servidor não consegue provar cada moeda, mas consegue
// notar um salto que o uso normal não explica. A etapa 1 só RECUSA valores impossíveis (negativo, fracionado, absurdo)
// e REGISTRA os saltos suspeitos na trilha de auditoria. Recusar saltos grandes feriria quem compra pacote de moedas de verdade.

/** Teto absoluto: acima disso o valor é lixo ou adulteração. */
export const MAX_COINS = 100_000_000;
/** Ganho máximo plausível por minuto de relógio entre dois backups: 1 moeda por minuto, com bônus de copo cheio, combinações e passivo, com folga. */
export const MAX_COINS_PER_MIN = 6;
/** Folga fixa por backup: missões, práticas, leituras, moedas pelo tempo bloqueado e um pacote comprado na loja. */
export const ALLOWANCE = 30_000;
/** Um relógio do aparelho adiantado mais que isso, em relação ao servidor, já é suspeito por si. */
export const CLOCK_SKEW_MS = 10 * 60_000;

export type CoinCheck =
  | { ok: false; reason: 'invalid' }
  | { ok: true; suspect: false; delta: number }
  | { ok: true; suspect: true; delta: number; limit: number; why: 'jump' | 'clock' | 'first' };

/** O valor de `coins` no documento de backup, ou undefined se o documento não tem moedas. */
export function coinsOf(data: Record<string, unknown>): number | undefined {
  const c = data.coins;
  return typeof c === 'number' || c === undefined ? c : Number.NaN;
}

export function checkCoins(input: {
  next: number | undefined;
  nextAt: number;
  prev: { coins: number | undefined; at: number } | null;
  now: number;
}): CoinCheck {
  const { next, nextAt, prev, now } = input;
  if (next === undefined) return { ok: true, suspect: false, delta: 0 };
  if (!Number.isInteger(next) || next < 0 || next > MAX_COINS) return { ok: false, reason: 'invalid' };
  if (nextAt > now + CLOCK_SKEW_MS) return { ok: true, suspect: true, delta: next - (prev?.coins ?? 0), limit: 0, why: 'clock' };
  // Primeiro backup: quem reinstala traz o que ganhou antes, mas valor altíssimo logo de saída merece olhar.
  if (!prev || prev.coins === undefined) {
    const limit = ALLOWANCE;
    return next > limit ? { ok: true, suspect: true, delta: next, limit, why: 'first' } : { ok: true, suspect: false, delta: next };
  }
  const delta = next - prev.coins;
  if (delta <= 0) return { ok: true, suspect: false, delta };
  const elapsedMin = Math.max(0, Math.min(nextAt, now) - prev.at) / 60_000;
  const limit = Math.round(elapsedMin * MAX_COINS_PER_MIN + ALLOWANCE);
  return delta > limit ? { ok: true, suspect: true, delta, limit, why: 'jump' } : { ok: true, suspect: false, delta };
}
