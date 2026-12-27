// Junta tudo o que precisa acontecer sozinho: ler o uso do aparelho, registrar o tempo offline, pagar as moedas,
// mandar o ranking e cuidar dos avisos (ADR-0033). Roda ao abrir o app, com ele aberto e em segundo plano.
// As regras estão em lib/offline.ts e lib/alerts.ts, que têm testes; aqui só ligamos aparelho, servidor e estado.
import { Platform } from 'react-native';
import { countsUnlocks, getDailyUsage, hasUsageStatsPermission, hideCupNotification, isUsageStatsAvailable, showCupNotification } from '../../modules/usage-stats';
import { translate, type Key } from '@/i18n';
import { useApp } from '@/store/useApp';
import { communityAlert, cupNotice, planDayReports, shouldAlertUnlocks, type DayStats, type ReportPlan } from './alerts';
import { getBackend } from './cloud';
import { minutesLabel } from './format';
import { notificationsGranted, presentAlert, syncDayReports } from './notifications';
import { offlineToday, weekOffline } from './offline';
import { dayKey, todayStats } from './stats';

const USAGE_DAYS = 7;
const USAGE_EVERY_MS = 5 * 60_000;
const PUSH_EVERY_MS = 10 * 60_000;
const COMMUNITY_EVERY_MS = 2 * 60_000;

let readAt = 0;
/** Como `readUsage`, mas só se a última leitura já passou do intervalo: ler 7 dias de eventos trava a tela por um instante. */
export function refreshUsage(now = Date.now()): void {
  if (now - readAt >= USAGE_EVERY_MS) readUsage(now);
}

/** Lê o sistema, registra os dias e paga as moedas dos dias terminados. */
export function readUsage(now = Date.now()): void {
  readAt = now;
  if (!isUsageStatsAvailable || !hasUsageStatsPermission()) return;
  const days = getDailyUsage(USAGE_DAYS, now);
  if (!days.length) return;
  useApp.getState().recordUsage(days, now);
  useApp.getState().creditPassive(days, now);
}

const todayOf = (now: number) => {
  const st = useApp.getState();
  return offlineToday(st.sessions, st.offlineLog, { sleepMin: st.settings.sleepMin, includeAuto: st.settings.autoOffline }, now);
};

let pushed = { key: '', at: 0 };
/** Manda os totais da semana, sem a pessoa precisar abrir o ranking. Sem conta ou sem rede, fica para a próxima. Devolve true quando enviou. */
export async function pushWeek(now = Date.now()): Promise<boolean> {
  const community = getBackend()?.community;
  if (!community) return false;
  const st = useApp.getState();
  const { week, offlineMinutes, cups } = weekOffline(st.sessions, st.offlineLog, { sleepMin: st.settings.sleepMin, includeAuto: st.settings.autoOffline && st.settings.rankAuto }, now);
  const key = `${week}|${offlineMinutes}|${cups}`;
  if (pushed.key === key && now - pushed.at < PUSH_EVERY_MS) return false;
  try {
    await community.putWeek({ week, offlineMinutes, cups });
    pushed = { key, at: now };
    return true;
  } catch {
    return false; // sem login ou sem rede
  }
}

async function unlockAlert(now: number) {
  if (!countsUnlocks) return;
  const st = useApp.getState();
  const unlocks = st.offlineLog[dayKey(now)]?.unlocks ?? 0;
  if (!shouldAlertUnlocks({ enabled: st.settings.notifyUnlocks, unlocks, alertedDay: st.alerts.unlockDay, now })) return;
  const lang = st.settings.language;
  const sent = await presentAlert('alert-unlocks', { title: translate(lang, 'alerts.unlocks.title', { n: unlocks }), body: translate(lang, 'alerts.unlocks.body'), route: '/' }, lang);
  if (sent) useApp.getState().markAlerts({ unlockDay: dayKey(now) });
}

function reportText(r: ReportPlan) {
  const lang = useApp.getState().settings.language;
  if (!r.stats) return { id: r.id, at: r.at, title: translate(lang, 'alerts.report.title'), body: translate(lang, 'alerts.report.generic') };
  const d = new Date(r.readAt);
  const time = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  const { offlineMin, screenMin, unlocks, cups } = r.stats;
  const key: Key = screenMin === undefined ? 'alerts.report.cups' : unlocks === undefined ? 'alerts.report.screen' : 'alerts.report.full';
  const body = translate(lang, key, { offline: minutesLabel(offlineMin), screen: minutesLabel(screenMin ?? 0), unlocks: unlocks ?? 0, cups });
  return { id: r.id, at: r.at, title: translate(lang, 'alerts.report.until', { time }), body };
}

async function dayReport(now: number) {
  const st = useApp.getState();
  const today = todayOf(now);
  const stats: DayStats = {
    offlineMin: today.totalMin,
    cups: todayStats(st.sessions, now).cups,
    ...(today.read ? { screenMin: today.screenMin, ...(countsUnlocks ? { unlocks: today.unlocks } : {}) } : {}),
  };
  await syncDayReports(planDayReports({ now, enabled: st.settings.notifyReport, today: stats }).map(reportText), st.settings.language);
}

/** O aviso fixo com o nível do copo (só Android). */
export async function cupBar(now = Date.now()): Promise<void> {
  if (Platform.OS !== 'android') return;
  const st = useApp.getState();
  if (!st.settings.cupNotification || !(await notificationsGranted())) return hideCupNotification();
  const lang = st.settings.language;
  const n = cupNotice({ now, active: st.active, offlineMin: todayOf(now).totalMin, goalMin: st.settings.goalMin });
  showCupNotification({
    channelName: translate(lang, 'alerts.cup.channel'),
    title: n.kind === 'brew' ? translate(lang, 'alerts.cup.brewTitle', { pct: n.pct }) : translate(lang, 'alerts.cup.dayTitle', { pct: n.pct }),
    body: n.kind === 'brew' ? translate(lang, 'alerts.cup.brewBody') : translate(lang, 'alerts.cup.dayBody', { done: minutesLabel(n.doneMin), goal: minutesLabel(n.goalMin) }),
    progress: n.pct,
    endsAt: n.kind === 'brew' ? n.startedAt + n.targetMs : 0,
  });
}

let communityAt = 0;
/** Avisa de curtidas e comentários novos, sem dizer de quem. */
async function communityCheck(now: number) {
  const community = getBackend()?.community;
  const st = useApp.getState();
  if (!community || !st.settings.notifyCommunity || now - communityAt < COMMUNITY_EVERY_MS) return;
  communityAt = now;
  try {
    const { notifications } = await community.notifications();
    const { alert, since } = communityAlert(notifications, useApp.getState().alerts.communitySince, now);
    if (alert) {
      const lang = useApp.getState().settings.language;
      const body =
        alert.likes && alert.comments
          ? translate(lang, 'alerts.community.both', { n: alert.likes + alert.comments })
          : alert.comments
            ? translate(lang, 'alerts.community.comment', { n: alert.comments })
            : translate(lang, 'alerts.community.like', { n: alert.likes });
      if (!(await presentAlert('community-news', { title: translate(lang, 'alerts.community.title'), body, route: '/avisos' }, lang))) return;
    }
    useApp.getState().markAlerts({ communitySince: since });
  } catch {
    // sem login ou sem rede
  }
}

let running: Promise<void> | null = null;
/** A passada completa. Chamadas que chegam durante uma passada esperam a mesma. */
export function runSync(now = Date.now()): Promise<void> {
  running ??= (async () => {
    readUsage(now);
    await Promise.allSettled([unlockAlert(now), dayReport(now), cupBar(now), pushWeek(now), communityCheck(now)]);
  })().finally(() => {
    running = null;
  });
  return running;
}
