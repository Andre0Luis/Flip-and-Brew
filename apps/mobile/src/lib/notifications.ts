import { Platform } from 'react-native';
import Constants, { ExecutionEnvironment } from 'expo-constants';
import { translate, type Lang } from '@/i18n';
import { quoteOfDay } from '@/data/quotes';
import { REPORT_PREFIX } from './alerts';
import { REMINDER_PREFIX, type ReminderPlan } from './reminders';

// Notificação local, silenciosa, avisando que o copo encheu. Só existe no aparelho e só quando a pessoa liga em Ajustes.
const CHANNEL = 'brew-done';
/** Dois avisos silenciosos: copo pronto (ou fim do foco) e fim da pausa do Pomodoro. */
export type NoticeKind = 'brew' | 'break';
const IDS: Record<NoticeKind, string> = { brew: 'brew-done', break: 'break-done' };
const TEXT: Record<NoticeKind, { title: 'notify.title' | 'notify.breakTitle'; body: 'notify.body' | 'notify.breakBody' }> = {
  brew: { title: 'notify.title', body: 'notify.body' },
  break: { title: 'notify.breakTitle', body: 'notify.breakBody' },
};

function mod() {
  // No Expo Go as notificações foram removidas (SDK 53+) e carregar a biblioteca só gera erro.
  if (Platform.OS === 'web' || Constants.executionEnvironment === ExecutionEnvironment.StoreClient) return null;
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    return require('expo-notifications') as typeof import('expo-notifications');
  } catch {
    return null;
  }
}

/** Só olha se as notificações já estão permitidas; não abre o pedido do sistema. */
export async function notificationsGranted(): Promise<boolean> {
  const N = mod();
  if (!N) return false;
  try {
    return (await N.getPermissionsAsync()).granted;
  } catch {
    return false;
  }
}

export async function ensureNotificationPermission(): Promise<boolean> {
  const N = mod();
  if (!N) return false;
  try {
    const cur = await N.getPermissionsAsync();
    if (cur.granted) return true;
    if (!cur.canAskAgain) return false;
    return (await N.requestPermissionsAsync()).granted;
  } catch {
    return false;
  }
}

export async function scheduleBrewDone(at: number, lang: Lang, kind: NoticeKind = 'brew'): Promise<void> {
  const N = mod();
  if (!N || at <= Date.now()) return;
  try {
    if (!(await N.getPermissionsAsync()).granted) return;
    if (Platform.OS === 'android') {
      await N.setNotificationChannelAsync(CHANNEL, {
        name: translate(lang, 'notify.channel'),
        importance: N.AndroidImportance.LOW, // sem som e sem vibração
        sound: null,
        vibrationPattern: null,
        enableVibrate: false,
      });
    }
    await N.cancelScheduledNotificationAsync(IDS[kind]).catch(() => {});
    await N.scheduleNotificationAsync({
      identifier: IDS[kind],
      content: { title: translate(lang, TEXT[kind].title), body: translate(lang, TEXT[kind].body), sound: false },
      trigger: { type: N.SchedulableTriggerInputTypes.DATE, date: new Date(at), channelId: CHANNEL },
    });
  } catch {
    // sem notificação o copo continua igual
  }
}

export async function cancelBrewDone(kind: NoticeKind = 'brew'): Promise<void> {
  const N = mod();
  if (!N) return;
  try {
    await N.cancelScheduledNotificationAsync(IDS[kind]);
  } catch {
    // nada agendado
  }
}

const DAILY_CHANNEL = 'daily-reminders';

/**
 * Reagenda os lembretes diários: apaga os antigos e agenda o plano de novo. Um aviso por dia, porque cada manhã leva a frase do dia.
 * Sem permissão ou com o plano vazio, só apaga.
 */
export async function syncDailyReminders(plan: ReminderPlan[], lang: Lang): Promise<void> {
  const N = mod();
  if (!N) return;
  try {
    const old = await N.getAllScheduledNotificationsAsync();
    await Promise.all(
      old.filter((n) => n.identifier.startsWith(REMINDER_PREFIX)).map((n) => N.cancelScheduledNotificationAsync(n.identifier).catch(() => {})),
    );
    if (!plan.length || !(await N.getPermissionsAsync()).granted) return;
    if (Platform.OS === 'android') {
      await N.setNotificationChannelAsync(DAILY_CHANNEL, {
        name: translate(lang, 'daily.channel'),
        importance: N.AndroidImportance.DEFAULT,
        sound: null, // aparece na barra, sem som e sem vibração
        vibrationPattern: null,
        enableVibrate: false,
      });
    }
    for (const r of plan) {
      const q = quoteOfDay(lang, new Date(r.at));
      const content =
        r.kind === 'morning'
          ? { title: translate(lang, 'daily.morningTitle'), body: `“${q.text}” ${q.author}` }
          : { title: translate(lang, 'daily.checkinTitle'), body: translate(lang, 'daily.checkinBody') };
      await N.scheduleNotificationAsync({
        identifier: r.id,
        content: { ...content, sound: false, data: { daily: r.kind } },
        trigger: { type: N.SchedulableTriggerInputTypes.DATE, date: new Date(r.at), channelId: DAILY_CHANNEL },
      });
    }
  } catch {
    // sem lembrete o app segue igual
  }
}

/** Chama `cb` com a tela a abrir quando a pessoa toca num aviso com o app aberto ou em segundo plano. Devolve a função para parar. */
export function onNotificationTap(cb: (route: string) => void): () => void {
  const N = mod();
  if (!N) return () => {};
  const sub = N.addNotificationResponseReceivedListener((r) => {
    const data = r.notification.request.content.data;
    if (typeof data?.route === 'string') cb(data.route);
    else if (data?.daily) cb('/');
  });
  return () => sub.remove();
}

const INSIGHT_CHANNEL = 'insights';
/** Começo dos identificadores dos avisos que também aparecem com o app aberto. */
const SHOWN_IN_FOREGROUND = ['alert-', REPORT_PREFIX, 'community-'];

/** Sem um manipulador, o Expo não mostra nada com o app aberto. Só os avisos de uso, resumo e comunidade aparecem. */
export function showAlertsInForeground(): void {
  mod()?.setNotificationHandler({
    handleNotification: async (n) => {
      const show = SHOWN_IN_FOREGROUND.some((p) => n.request.identifier.startsWith(p));
      return { shouldShowBanner: show, shouldShowList: show, shouldPlaySound: false, shouldSetBadge: false };
    },
  });
}

async function insightChannel(N: NonNullable<ReturnType<typeof mod>>, lang: Lang) {
  if (Platform.OS !== 'android') return;
  await N.setNotificationChannelAsync(INSIGHT_CHANNEL, {
    name: translate(lang, 'alerts.channel'),
    importance: N.AndroidImportance.DEFAULT,
    sound: null,
    vibrationPattern: null,
    enableVibrate: false,
  });
}

/** Mostra um aviso agora. `route` é a tela que abre ao tocar. Devolve false sem permissão. */
export async function presentAlert(id: string, content: { title: string; body: string; route: string }, lang: Lang): Promise<boolean> {
  const N = mod();
  if (!N) return false;
  try {
    if (!(await N.getPermissionsAsync()).granted) return false;
    await insightChannel(N, lang);
    await N.scheduleNotificationAsync({
      identifier: id,
      content: { title: content.title, body: content.body, sound: false, data: { route: content.route } },
      trigger: Platform.OS === 'android' ? { channelId: INSIGHT_CHANNEL } : null,
    });
    return true;
  } catch {
    return false;
  }
}

export type ReportNotice = { id: string; at: number; title: string; body: string };

/** Troca os resumos agendados pelos novos. Com a lista vazia, só apaga. */
export async function syncDayReports(list: ReportNotice[], lang: Lang): Promise<void> {
  const N = mod();
  if (!N) return;
  try {
    const old = await N.getAllScheduledNotificationsAsync();
    await Promise.all(old.filter((n) => n.identifier.startsWith(REPORT_PREFIX)).map((n) => N.cancelScheduledNotificationAsync(n.identifier).catch(() => {})));
    if (!list.length || !(await N.getPermissionsAsync()).granted) return;
    await insightChannel(N, lang);
    for (const r of list) {
      await N.scheduleNotificationAsync({
        identifier: r.id,
        content: { title: r.title, body: r.body, sound: false, data: { route: '/bem-estar' } },
        trigger: { type: N.SchedulableTriggerInputTypes.DATE, date: new Date(r.at), channelId: INSIGHT_CHANNEL },
      });
    }
  } catch {
    // sem resumo o app segue igual
  }
}
