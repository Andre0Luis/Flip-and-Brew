import { useEffect } from 'react';
import { AppState } from 'react-native';
import { getBackend } from '@/lib/cloud';
import { showAlertsInForeground } from '@/lib/notifications';
import { cupBar, runSync } from '@/lib/offlineSync';
import { useApp } from '@/store/useApp';
import { registerBackgroundSync } from './backgroundTask';

const EVERY_MS = 5 * 60_000;

/**
 * Mantém o tempo offline, os avisos e o ranking em dia: ao abrir, ao voltar para o app, de tempos em tempos,
 * quando um copo começa ou termina e quando os ajustes mudam. Com o app fechado, quem faz isso é a tarefa em segundo plano.
 */
export function OfflineSync() {
  useEffect(() => {
    showAlertsInForeground();
    void registerBackgroundSync();
    let soon: ReturnType<typeof setTimeout> | null = null;
    const run = (delay = 800) => {
      if (soon) clearTimeout(soon);
      soon = setTimeout(() => void runSync(), delay);
    };
    run();
    const app = AppState.addEventListener('change', (s) => {
      if (s === 'active') run();
      else void cupBar();
    });
    const tick = setInterval(() => void runSync(), EVERY_MS);
    const store = useApp.subscribe((s, p) => {
      if (s.active !== p.active) void cupBar();
      if (s.sessions !== p.sessions || s.settings !== p.settings) run(2000);
    });
    // Entrar na conta manda o ranking na hora.
    const auth = getBackend()?.onChange((user) => user && run(2000));
    return () => {
      if (soon) clearTimeout(soon);
      clearInterval(tick);
      app.remove();
      store();
      auth?.();
    };
  }, []);

  return null;
}
