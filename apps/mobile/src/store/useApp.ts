import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { appStorage } from './storage';
import type { ActiveBrew, Checkin, Profile, Session, Settings } from './types';
import { byId, CATALOG, STARTER_IDS } from '@/data/catalog';
import { MIN_LOGGED_MS, outcomeOf } from '@/lib/brew';
import { dayKey, minutesByDay, streak } from '@/lib/stats';
import { makeDemoCheckins, makeDemoSessions } from '@/lib/demo';
import { makeTestData } from '@/lib/testUser';
import { withCheckin, withoutCheckin } from '@/lib/checkin';
import { cleanProfile } from '@/lib/profile';
import { discountFor, priceOf } from '@/lib/pricing';
import { earnBonus } from '@/lib/earnings';
import { canUseTestTools } from '@/lib/admin';
import { DEFAULT_POMO, makeRest, normalizePomo, pomodorosToday, type Rest } from '@/lib/pomodoro';
import { DEFAULT_CHECKIN_HOUR, DEFAULT_MORNING_HOUR } from '@/lib/reminders';
import { cleanAvatar, type Avatar } from '@/lib/avatar';
import { NO_PASSIVE, SLEEP_LIMITS, applyPlan, normalizeSleep, planPassive, type PassiveState } from '@/lib/passive';
import type { UsageDay } from '@/lib/usage';
import { recordUsage, type OfflineLog } from '@/lib/offline';
import { LATEST_RELEASE } from '@/lib/whatsNew';
import { ALL_BONUS, allClaimed, bonusClaimed, claimKey, missionsFor, pruneClaims } from '@/lib/missions';

export const DEFAULT_SETTINGS: Settings = { language: 'pt', goalMin: 120, themeMode: 'system', autoStart: true, quickBrew: false, notifyOnDone: false, passiveCoins: true, sleepMin: SLEEP_LIMITS.default, autoOffline: true, rankAuto: true, notifyUnlocks: true, notifyReport: true, notifyCommunity: true, cupNotification: false, latteSound: true, dailyMorning: true, dailyCheckin: true, morningHour: DEFAULT_MORNING_HOUR, checkinHour: DEFAULT_CHECKIN_HOUR, dimDuringBrew: false, focusMode: 'coffee', pomodoro: DEFAULT_POMO, faceUpSign: 0 };

type State = {
  coins: number;
  owned: string[];
  brewerId: string;
  cupId: string;
  /** pacote de café em uso; muda as moedas ganhas */
  packId: string;
  active: ActiveBrew | null;
  /** pausa do Pomodoro em andamento */
  rest: Rest | null;
  sessions: Session[];
  /** energia diária em xícaras (1 a 5), um registro por dia */
  checkins: Checkin[];
  lastResultId: string | null;
  /** missões diárias já resgatadas, como "2026-10-14:checkin" (só os últimos dias) */
  missionsClaimed: string[];
  /** missões resgatadas desde sempre (não conta o bônus) */
  missionsDone: number;
  /** dias em que as três missões foram resgatadas */
  missionBonusDays: number;
  /** moedas pelo tempo com a tela bloqueada: desde quando conta, dias pagos e aviso pendente */
  passive: PassiveState;
  /** registro do tempo offline lido do sistema, dia a dia; só no aparelho, fora do backup */
  offlineLog: OfflineLog;
  /** o que já foi avisado: o dia do aviso de desbloqueios e até onde a comunidade foi lida */
  alerts: { unlockDay: string | null; communitySince: string | null };
  /** dicas de primeira vez já vistas (chaves como 'coins' e 'early') */
  seenTips: string[];
  /** perfil opcional (dados pessoais e preferências de café) */
  profile: Profile;
  practiceAccepted: string | null; // dayKey
  practicesDone: string[]; // dayKeys
  articlesRead: string[];
  settings: Settings;
  /** foto ou desenho do perfil; só no aparelho, fora do backup */
  avatar: Avatar | null;
  /** a introdução já foi vista */
  onboarded: boolean;
  /** o tutorial do Início (balões passo a passo) já foi visto */
  tutorialDone: boolean;
  /** melhor nota (0 a 100) em cada desenho do simulador de latte art; só no aparelho, fora do backup */
  latteBest: Record<string, number>;
  /** última versão do aviso de novidades que a pessoa viu (lib/whatsNew.ts); null = nunca viu nenhuma */
  seenRelease: string | null;
  /** a orientação logo após o cadastro (lembretes e moedas pelo tempo bloqueado) já foi vista neste aparelho */
  firstStepsDone: boolean;
  /** Início está na tela e em primeiro plano; usado para iniciar o copo ao virar o celular. */
  homeFocused: boolean;
  /** quando o último copo terminou, para não reiniciar sozinho */
  lastEndedAt: number;

  setOnboarded: (v: boolean) => void;
  markReleaseSeen: () => void;
  /** Guarda a nota do simulador se for a melhor do desenho. Devolve true quando é um novo recorde. */
  recordLatte: (pattern: string, score: number) => boolean;
  setAvatar: (a: Avatar | null) => void;
  finishFirstSteps: () => void;
  setTutorialDone: (v: boolean) => void;
  setHomeFocused: (v: boolean) => void;
  setSettings: (s: Partial<Settings>) => void;
  start: (now?: number) => boolean;
  /** Encerra o copo ativo. Devolve o id da sessão registrada ou null se foi descartada. */
  finish: (now?: number) => string | null;
  /** Registra (ou troca) a energia de hoje, de 1 a 5 xícaras. */
  setCheckin: (energy: number, now?: number) => void;
  /** Apaga o check-in de um dia (para refazer). */
  removeCheckin: (day: string) => void;
  /** Resgata a recompensa de uma missão concluída hoje. Devolve as moedas ganhas (0 se não pôde). 'all' resgata o bônus das três. */
  claimMission: (id: string, now?: number) => number;
  /**
   * Paga os dias terminados que ainda não renderam moeda pelo tempo com a tela bloqueada (lib/passive.ts). Idempotente.
   * Na primeira chamada só marca o dia de início: dias anteriores não contam. Devolve as moedas ganhas agora.
   */
  creditPassive: (days: UsageDay[], now?: number) => number;
  dismissPassiveNotice: () => void;
  /** Guarda a leitura do sistema no registro offline (lib/offline.ts). */
  recordUsage: (days: UsageDay[], now?: number) => void;
  markAlerts: (patch: Partial<State['alerts']>) => void;
  /** Marca uma dica de primeira vez como vista. */
  markTip: (key: string) => void;
  /** Atualiza o perfil. Passe undefined para limpar um campo. */
  setProfile: (patch: Partial<Record<keyof Profile, unknown>>) => void;
  clearProfile: () => void;
  setResult: (id: string, patch: Partial<Pick<Session, 'trigger' | 'mood'>>) => void;
  buy: (id: string) => 'ok' | 'owned' | 'poor' | 'locked';
  equip: (id: string) => void;
  acceptPractice: () => void;
  completePractice: (coins: number) => void;
  markRead: (id: string) => boolean;
  addCoins: (n: number) => void;
  loadDemo: () => void;
  /** Progresso farto para testes: muitas moedas, todos os itens e 90 dias de histórico. */
  loadTestUser: () => void;
  /** começa a pausa depois de um pomodoro (curta, ou longa a cada 4 focos) */
  startRest: (now?: number) => void;
  endRest: () => void;
  resetAll: () => void;
};

const initial = {
  coins: 100,
  owned: STARTER_IDS,
  brewerId: 'melitta',
  cupId: 'paper',
  packId: 'pack-extraforte',
  active: null as ActiveBrew | null,
  rest: null as Rest | null,
  sessions: [] as Session[],
  checkins: [] as Checkin[],
  lastResultId: null as string | null,
  profile: {} as Profile,
  seenTips: [] as string[],
  passive: NO_PASSIVE,
  offlineLog: {} as OfflineLog,
  alerts: { unlockDay: null, communitySince: null } as State['alerts'],
  missionsClaimed: [] as string[],
  missionsDone: 0,
  missionBonusDays: 0,
  practiceAccepted: null as string | null,
  practicesDone: [] as string[],
  articlesRead: [] as string[],
  settings: DEFAULT_SETTINGS,
  avatar: null as Avatar | null,
  onboarded: false,
  seenRelease: null as string | null,
  latteBest: {} as Record<string, number>,
  firstStepsDone: false,
  tutorialDone: false,
  homeFocused: false,
  lastEndedAt: 0,
};

export const useApp = create<State>()(
  persist(
    (set, get) => ({
      ...initial,

      // Quem acaba de instalar termina a introdução sem ver "novidades": para essa pessoa, tudo é novo.
      setOnboarded: (v) => set((st) => (v && !st.onboarded ? { onboarded: true, seenRelease: st.seenRelease ?? LATEST_RELEASE } : { onboarded: v })),
      markReleaseSeen: () => set({ seenRelease: LATEST_RELEASE }),
      recordLatte: (pattern, score) => {
        const best = get().latteBest[pattern] ?? 0;
        if (score <= best) return false;
        set((st) => ({ latteBest: { ...st.latteBest, [pattern]: score } }));
        return true;
      },
      setAvatar: (a) => set({ avatar: a ? cleanAvatar(a) : null }),
      finishFirstSteps: () => set({ firstStepsDone: true }),
      setTutorialDone: (v) => set({ tutorialDone: v }),
      setHomeFocused: (v) => set({ homeFocused: v }),
      setCheckin: (energy, now = Date.now()) => set((st) => ({ checkins: withCheckin(st.checkins, energy, now) })),
      creditPassive: (days, now = Date.now()) => {
        const st = get();
        if (!st.settings.passiveCoins) return 0;
        if (st.passive.since === null) {
          set({ passive: { ...st.passive, since: dayKey(now) } });
          return 0;
        }
        const plan = planPassive({ days, now, sleepMin: normalizeSleep(st.settings.sleepMin), cupMinByDay: minutesByDay(st.sessions), since: st.passive.since, credited: st.passive.credited });
        if (!plan.credits.length) return 0;
        set({ coins: st.coins + plan.total, passive: applyPlan(st.passive, plan) });
        return plan.total;
      },
      dismissPassiveNotice: () => set((st) => ({ passive: { ...st.passive, notice: null } })),
      recordUsage: (days, now = Date.now()) => {
        const log = recordUsage(get().offlineLog, days, now);
        if (log !== get().offlineLog) set({ offlineLog: log });
      },
      markAlerts: (patch) => set((st) => ({ alerts: { ...st.alerts, ...patch } })),
      markTip: (key) => set((st) => (st.seenTips.includes(key) ? {} : { seenTips: [...st.seenTips, key] })),
      claimMission: (id, now = Date.now()) => {
        const st = get();
        const ms = missionsFor({ sessions: st.sessions, checkins: st.checkins, practicesDone: st.practicesDone, goalMin: st.settings.goalMin, claimed: st.missionsClaimed }, now);
        const key = claimKey(dayKey(now), id);
        if (st.missionsClaimed.includes(key)) return 0;
        let coins = 0;
        if (id === 'all') {
          if (!allClaimed(ms) || bonusClaimed(st.missionsClaimed, now)) return 0;
          coins = ALL_BONUS;
        } else {
          const m = ms.find((x) => x.id === id);
          if (!m || !m.done) return 0;
          coins = m.reward;
        }
        set({
          coins: st.coins + coins,
          missionsClaimed: pruneClaims([...st.missionsClaimed, key], now),
          ...(id === 'all' ? { missionBonusDays: st.missionBonusDays + 1 } : { missionsDone: st.missionsDone + 1 }),
        });
        return coins;
      },
      removeCheckin: (day) => set((st) => ({ checkins: withoutCheckin(st.checkins, day) })),
      setProfile: (patch) => set((st) => ({ profile: cleanProfile({ ...st.profile, ...patch }) })),
      clearProfile: () => set({ profile: {}, avatar: null }),
      setSettings: (s) => set((st) => ({ settings: { ...st.settings, ...s, ...(s.pomodoro ? { pomodoro: normalizePomo(s.pomodoro) } : {}) } })),

      start: (now = Date.now()) => {
        const st = get();
        if (st.active) return false;
        const brewer = byId(st.brewerId);
        const pomodoro = st.settings.focusMode === 'pomodoro';
        const minutes = st.settings.quickBrew && canUseTestTools() ? 1 : pomodoro ? normalizePomo(st.settings.pomodoro).focusMin : brewer?.brewMinutes ?? 45;
        // Começar um copo encerra a pausa que estivesse correndo.
        set({ rest: null, active: { brewerId: st.brewerId, cupId: st.cupId, packId: st.packId, startedAt: now, targetMs: minutes * 60_000, ...(pomodoro ? { pomodoro: true } : {}) } });
        return true;
      },

      finish: (now = Date.now()) => {
        const st = get();
        const a = st.active;
        if (!a) return null;
        const o = outcomeOf(a.startedAt, a.targetMs, now, earnBonus(a.brewerId, a.cupId, a.packId).total);
        if (o.elapsedMs < MIN_LOGGED_MS) {
          set({ active: null, lastEndedAt: now });
          return null;
        }
        const session: Session = {
          id: `s-${a.startedAt}`,
          brewerId: a.brewerId,
          cupId: a.cupId,
          startedAt: a.startedAt,
          elapsedMs: o.elapsedMs,
          targetMs: a.targetMs,
          status: o.status,
          coins: o.coins,
          quality: o.quality,
          ...(a.pomodoro ? { pomodoro: true } : {}),
        };
        const sessions = [...st.sessions, session];
        // Cafeteiras liberadas por sequência.
        const days = streak(sessions, now);
        const unlocked = CATALOG.filter((i) => i.streakUnlock && days >= i.streakUnlock && !st.owned.includes(i.id)).map((i) => i.id);
        set({
          active: null,
          sessions,
          coins: st.coins + o.coins,
          owned: unlocked.length ? [...st.owned, ...unlocked] : st.owned,
          lastResultId: session.id,
          lastEndedAt: now,
        });
        return session.id;
      },

      setResult: (id, patch) => set((st) => ({ sessions: st.sessions.map((s) => (s.id === id ? { ...s, ...patch } : s)) })),

      buy: (id) => {
        const st = get();
        const item = byId(id);
        if (!item) return 'locked';
        if (st.owned.includes(id)) return 'owned';
        if (item.streakUnlock) return 'locked';
        const price = priceOf(item, discountFor({ checkins: st.checkins, sessions: st.sessions, goalMin: st.settings.goalMin }).percent);
        if (st.coins < price) return 'poor';
        set({ coins: st.coins - price, owned: [...st.owned, id] });
        return 'ok';
      },

      equip: (id) => {
        const st = get();
        const item = byId(id);
        if (!item || !st.owned.includes(id)) return;
        set(item.kind === 'brewer' ? { brewerId: id } : item.kind === 'beans' ? { packId: id } : { cupId: id });
      },

      acceptPractice: () => set({ practiceAccepted: dayKey(Date.now()) }),
      completePractice: (coins) =>
        set((st) => {
          const k = dayKey(Date.now());
          if (st.practicesDone.includes(k)) return {};
          return { practicesDone: [...st.practicesDone, k], coins: st.coins + coins };
        }),

      markRead: (id) => {
        const st = get();
        if (st.articlesRead.includes(id)) return false;
        set({ articlesRead: [...st.articlesRead, id], coins: st.coins + 2 });
        return true;
      },

      addCoins: (n) => set((st) => ({ coins: st.coins + n })),

      loadDemo: () =>
        set((st) => ({
          sessions: makeDemoSessions(),
          checkins: makeDemoCheckins(),
          coins: Math.max(st.coins, 480),
          owned: Array.from(new Set([...st.owned, 'press', 'mug', 'glass', 'tiny'])),
          practicesDone: [dayKey(Date.now() - 86_400_000), dayKey(Date.now() - 2 * 86_400_000), dayKey(Date.now() - 3 * 86_400_000)],
          articlesRead: ['antifragil', 'controle'],
        })),

      loadTestUser: () => set({ ...makeTestData(), active: null, lastResultId: null, onboarded: true }),

      startRest: (now = Date.now()) => set((st) => ({ rest: makeRest(pomodorosToday(st.sessions, now), now, normalizePomo(st.settings.pomodoro)) })),
      endRest: () => set({ rest: null }),

      resetAll: () => set({ ...initial, settings: get().settings, onboarded: true, seenRelease: get().seenRelease }),
    }),
    {
      name: 'flip-and-brew-v2',
      version: 3,
      storage: createJSONStorage(() => appStorage),
      // v1 guardava o gatilho como texto em português e não tinha idioma.
      migrate: (persisted) => {
        const p = (persisted ?? {}) as Record<string, any>;
        const legacy: Record<string, string> = { Notificação: 'notification', Tédio: 'boredom', Trabalho: 'work', Hábito: 'habit', Outro: 'other' };
        if (Array.isArray(p.sessions)) p.sessions = p.sessions.map((s: any) => (s.trigger && legacy[s.trigger] ? { ...s, trigger: legacy[s.trigger] } : s));
        p.settings = { ...DEFAULT_SETTINGS, ...(p.settings ?? {}) };
        // Quem já usava o app não precisa da introdução.
        if (p.onboarded === undefined) p.onboarded = Array.isArray(p.sessions) && p.sessions.length > 0;
        // Quem já tem copos não precisa das dicas de primeira vez.
        if (p.seenTips === undefined && Array.isArray(p.sessions) && p.sessions.length > 0) p.seenTips = ['coins', 'early'];
        return p as State;
      },
      // O idioma e as demais configurações novas entram por cima do que já estava salvo.
      merge: (persisted, current) => {
        const p = (persisted ?? {}) as Partial<State>;
        const owned = Array.from(new Set([...STARTER_IDS, ...(p.owned ?? current.owned)]));
        return { ...current, ...p, owned, settings: { ...DEFAULT_SETTINGS, ...(p.settings ?? {}) } };
      },
      partialize: (s) => ({
        coins: s.coins,
        owned: s.owned,
        brewerId: s.brewerId,
        cupId: s.cupId,
        packId: s.packId,
        active: s.active,
        rest: s.rest,
        sessions: s.sessions,
        checkins: s.checkins,
        lastResultId: s.lastResultId,
        profile: s.profile,
        seenTips: s.seenTips,
        passive: s.passive,
        offlineLog: s.offlineLog,
        alerts: s.alerts,
        missionsClaimed: s.missionsClaimed,
        missionsDone: s.missionsDone,
        missionBonusDays: s.missionBonusDays,
        practiceAccepted: s.practiceAccepted,
        practicesDone: s.practicesDone,
        articlesRead: s.articlesRead,
        settings: s.settings,
        onboarded: s.onboarded,
        seenRelease: s.seenRelease,
        latteBest: s.latteBest,
        avatar: s.avatar,
        firstStepsDone: s.firstStepsDone,
        tutorialDone: s.tutorialDone,
      }),
    },
  ),
);
