import { Platform } from 'react-native';
import { daysFromEvents } from '../../src/lib/screenEvents';
import UsageStatsModule, { type CupNotice, type NativeDailyUsage, type PickerLabels } from './src/UsageStatsModule';

export type DailyUsage = NativeDailyUsage;
export type { CupNotice, PickerLabels };

/** true no Android e no iPhone com o módulo nativo compilado no app. */
export const isUsageStatsAvailable = !!UsageStatsModule;

/** false no iPhone: o Tempo de Uso só dá uma estimativa do tempo de tela, sem desbloqueios nem bloqueios. */
export const countsUnlocks = UsageStatsModule?.countsUnlocks ?? true;

export function hasUsageStatsPermission(): boolean {
  try {
    return UsageStatsModule?.hasUsageStatsPermission() ?? false;
  } catch {
    return false;
  }
}

/** Android abre a tela do sistema; iPhone pede o Tempo de Uso e espera a pessoa escolher os apps. */
export async function requestUsageStatsPermission(labels: PickerLabels): Promise<void> {
  try {
    if (Platform.OS === 'ios') await UsageStatsModule?.requestUsageStatsPermission(labels);
    else UsageStatsModule?.requestUsageStatsPermission();
  } catch {
    // sem a tela do sistema, não há o que fazer
  }
}

/** Um dia por entrada, do mais antigo ao de hoje. No Android a conta sai dos eventos de tela; no iPhone, do monitor. */
export function getDailyUsage(days: number, now = Date.now()): DailyUsage[] {
  try {
    if (!UsageStatsModule) return [];
    if (Platform.OS !== 'android') return UsageStatsModule.getDailyUsage?.(days) ?? [];
    // Um dia a mais para saber em que estado a tela estava à meia-noite do primeiro dia pedido.
    const d = new Date(now);
    const since = new Date(d.getFullYear(), d.getMonth(), d.getDate() - days).getTime();
    const events = UsageStatsModule.getScreenEvents?.(since) ?? [];
    return events.length ? daysFromEvents(events, days, now) : [];
  } catch {
    return [];
  }
}

/** Aviso fixo com o nível do copo (só Android). Devolve false quando não dá para mostrar. */
export function showCupNotification(notice: CupNotice): boolean {
  try {
    return UsageStatsModule?.showCupNotification?.(notice) ?? false;
  } catch {
    return false;
  }
}

export function hideCupNotification(): void {
  try {
    UsageStatsModule?.hideCupNotification?.();
  } catch {
    // nada para esconder
  }
}
