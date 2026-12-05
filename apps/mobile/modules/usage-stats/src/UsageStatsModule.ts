import { NativeModule, requireOptionalNativeModule } from 'expo';
import type { ScreenEvent } from '../../../src/lib/screenEvents';

/**
 * `tracked` diz que o sistema cobre o dia inteiro, mesmo com zero minutos de tela (no iPhone, o monitor do Tempo de Uso
 * acompanhou o dia; no Android, há eventos de antes dele).
 */
export type NativeDailyUsage = { dayStart: number; unlocks: number; locks: number; screenMs: number; tracked?: boolean };

/** Textos da lista de apps do iPhone, que é nativa e não passa pelas traduções do app. */
export type PickerLabels = { title: string; done: string; cancel: string };

/** Aviso fixo do copo. `endsAt` (horário em ms) liga a contagem regressiva; 0 desliga. */
export type CupNotice = { channelName: string; title: string; body: string; progress: number; endsAt: number };

declare class UsageStatsModule extends NativeModule<Record<string, never>> {
  /** Só o iPhone define, como `false`: lá não há contagem de desbloqueios nem de bloqueios. */
  countsUnlocks?: boolean;
  hasUsageStatsPermission(): boolean;
  /** Android abre a tela do sistema (sem argumentos); iPhone pede o Tempo de Uso e abre a lista de apps. */
  requestUsageStatsPermission(labels?: PickerLabels): void | Promise<boolean>;
  /** Só iPhone. */
  getDailyUsage?(days: number): NativeDailyUsage[];
  /** Só Android. */
  getScreenEvents?(since: number): ScreenEvent[];
  showCupNotification?(notice: CupNotice): boolean;
  hideCupNotification?(): void;
}

export default requireOptionalNativeModule<UsageStatsModule>('UsageStats');
