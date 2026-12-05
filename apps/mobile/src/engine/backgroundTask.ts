// A tarefa que o sistema roda de tempos em tempos, mesmo com o app fechado (ADR-0033). O intervalo é uma sugestão:
// o Android costuma rodar a cada 15 a 60 minutos; o iPhone decide sozinho e pode demorar horas.
// Precisa ser importado no começo (index.ts): em segundo plano não há tela montada.
import { Platform } from 'react-native';
import Constants, { ExecutionEnvironment } from 'expo-constants';

const TASK = 'flipandbrew-offline-sync';

function modules() {
  if (Platform.OS === 'web' || Constants.executionEnvironment === ExecutionEnvironment.StoreClient) return null;
  try {
    /* eslint-disable @typescript-eslint/no-require-imports */
    return {
      tasks: require('expo-task-manager') as typeof import('expo-task-manager'),
      background: require('expo-background-task') as typeof import('expo-background-task'),
    };
    /* eslint-enable @typescript-eslint/no-require-imports */
  } catch {
    return null;
  }
}

const m = modules();
m?.tasks.defineTask(TASK, async () => {
  try {
    /* eslint-disable @typescript-eslint/no-require-imports */
    const { runSync } = require('@/lib/offlineSync') as typeof import('@/lib/offlineSync');
    const { syncWidgets } = require('@/lib/widgets') as typeof import('@/lib/widgets');
    /* eslint-enable @typescript-eslint/no-require-imports */
    await runSync();
    await syncWidgets();
    return m.background.BackgroundTaskResult.Success;
  } catch {
    return m.background.BackgroundTaskResult.Failed;
  }
});

export async function registerBackgroundSync(): Promise<void> {
  try {
    await m?.background.registerTaskAsync(TASK, { minimumInterval: 15 });
  } catch {
    // sem segundo plano, tudo se atualiza ao abrir o app
  }
}
