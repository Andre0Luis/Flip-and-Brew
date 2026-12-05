import { LATEST_RELEASE, shouldShowWhatsNew } from '@/lib/whatsNew';
import test, { beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_SETTINGS, useApp } from './useApp';
import type { Session } from './types';
import { dayKey } from '@/lib/stats';
import { useAuth } from './useAuth';
import { missionsFor } from '@/lib/missions';

const MIN = 60_000;
const DAY = 86_400_000;
const pristine = useApp.getState();

beforeEach(() => {
  useApp.setState({ ...pristine, settings: { ...DEFAULT_SETTINGS }, sessions: [], active: null, coins: 100, owned: [...pristine.owned] }, true);
});

/** Meio-dia de hoje, no fuso local. Fixar o horário evita que o teste dependa da hora em que roda (perto da meia-noite o dia virava). */
const noon = () => new Date(new Date(Date.now()).setHours(12, 0, 0, 0)).getTime();

const fullSession = (daysAgo: number): Session => {
  const startedAt = noon() - daysAgo * DAY;
  return { id: `s-${startedAt}`, brewerId: 'v60', cupId: 'cup', startedAt, elapsedMs: 45 * MIN, targetMs: 45 * MIN, status: 'done', coins: 54, quality: 'encorpado' };
};

test('iniciar usa o tempo da cafeteira, ou 1 minuto no modo de teste', () => {
  const t0 = 1_000_000;
  assert.equal(useApp.getState().start(t0), true);
  assert.deepEqual(useApp.getState().active, { brewerId: 'melitta', cupId: 'paper', packId: 'pack-extraforte', startedAt: t0, targetMs: 40 * MIN });
  assert.equal(useApp.getState().start(t0 + 1), false); // já há um copo em andamento

  // O modo de 1 minuto só vale para administrador; para os demais, a opção salva é ignorada.
  useApp.setState({ active: null });
  useApp.getState().setSettings({ quickBrew: true });
  useApp.getState().start(t0);
  assert.equal(useApp.getState().active?.targetMs, 40 * MIN);

  // Conta comum, mesmo logada e verificada, continua sem o modo de 1 minuto.
  const user = { uid: 'u1', email: 'ana@exemplo.com', provider: 'google' as const, emailVerified: true };
  useAuth.setState({ user, role: 'user' });
  useApp.setState({ active: null });
  useApp.getState().start(t0);
  assert.equal(useApp.getState().active?.targetMs, 40 * MIN);

  // O papel de administrador vem do servidor.
  useAuth.setState({ user, role: 'admin' });
  useApp.setState({ active: null });
  useApp.getState().start(t0);
  assert.equal(useApp.getState().active?.targetMs, MIN);
  useAuth.setState({ user: null, role: null });
});

test('encerrar um copo cheio registra a sessão e soma as moedas com bônus', () => {
  const t0 = 1_000_000;
  useApp.getState().start(t0);
  const id = useApp.getState().finish(t0 + 40 * MIN + 5000);
  const st = useApp.getState();
  assert.ok(id);
  assert.equal(st.active, null);
  assert.equal(st.sessions.length, 1);
  assert.equal(st.sessions[0].status, 'done');
  assert.equal(st.coins, 100 + 40 + 8); // Melitta: 40 min + 20% de bônus do copo cheio
  assert.equal(st.lastResultId, id);
});

test('parar cedo rende o proporcional e abaixo de 30 s a sessão é descartada', () => {
  const t0 = 1_000_000;
  useApp.getState().start(t0);
  useApp.getState().finish(t0 + 20 * MIN);
  assert.equal(useApp.getState().sessions[0].status, 'interrupted');
  assert.equal(useApp.getState().coins, 120);

  useApp.getState().start(t0 + 100 * MIN);
  assert.equal(useApp.getState().finish(t0 + 100 * MIN + 10_000), null);
  assert.equal(useApp.getState().sessions.length, 1);
  assert.equal(useApp.getState().active, null);
});

test('comprar: saldo, item já seu e item que só abre por sequência', () => {
  const st = useApp.getState();
  assert.equal(st.buy('press'), 'poor'); // 300 moedas, há 100
  useApp.getState().addCoins(900);
  assert.equal(useApp.getState().buy('press'), 'ok');
  assert.equal(useApp.getState().coins, 700); // 1000 - 300, sem desconto ainda
  assert.equal(useApp.getState().buy('press'), 'owned');
  assert.equal(useApp.getState().buy('chemex'), 'locked');
  assert.equal(useApp.getState().buy('inexistente'), 'locked');
});

test('o desconto de check-in seguido vale na compra da cafeteira, mas não na xícara especial', () => {
  const day = 86_400_000;
  const now = Date.now();
  useApp.setState({ coins: 20_000, checkins: Array.from({ length: 10 }, (_, i) => ({ day: dayKey(now - i * day), energy: 3, at: now - i * day })) });
  assert.equal(useApp.getState().buy('moka'), 'ok'); // 1650 com 10% de desconto = 1485
  assert.equal(useApp.getState().coins, 18_515);
  assert.equal(useApp.getState().buy('camp'), 'ok'); // série especial: preço cheio
  assert.equal(useApp.getState().coins, 16_990); // 18515 - 1525
});

test('a combinação cafeteira + xícara aumenta as moedas do copo cheio', () => {
  useApp.setState({ brewerId: 'moka', cupId: 'tiny', owned: [...useApp.getState().owned, 'moka', 'tiny'] });
  const t0 = 1_000_000;
  assert.ok(useApp.getState().start(t0));
  const id = useApp.getState().finish(t0 + 30 * MIN + 5000)!; // moka: 30 min, +20% + 2% + 5% de combinação = +27%
  const s = useApp.getState().sessions.find((x) => x.id === id)!;
  assert.equal(s.coins, Math.round((30 + 6) * 1.27));
});

test('o pacote de café equipado entra nas moedas do copo e equipar pacote exige tê-lo', () => {
  assert.equal(useApp.getState().packId, 'pack-extraforte');
  useApp.getState().equip('pack-especial');
  assert.equal(useApp.getState().packId, 'pack-extraforte'); // não é dono ainda
  useApp.setState({ coins: 20_000 });
  assert.equal(useApp.getState().buy('pack-especial'), 'ok');
  useApp.getState().equip('pack-especial');
  assert.equal(useApp.getState().packId, 'pack-especial');
  const t0 = 2_000_000;
  assert.ok(useApp.getState().start(t0));
  const id = useApp.getState().finish(t0 + 40 * MIN + 5000)!; // Melitta (40 min) + papel + pacote especial: +35%
  assert.equal(useApp.getState().sessions.find((x) => x.id === id)!.coins, Math.round(48 * 1.35));
});

test('missões: resgatar só vale se concluída, uma vez por dia, e as três dão bônus', () => {
  const now = Date.now();
  const first = () => useApp.getState();
  const ms = missionsFor({ sessions: first().sessions, checkins: first().checkins, practicesDone: first().practicesDone, goalMin: first().settings.goalMin, claimed: first().missionsClaimed }, now);
  assert.equal(first().claimMission(ms[0].id, now), 0); // ainda não concluída
  // Conclui as três do dia com dados reais.
  useApp.setState({
    checkins: [{ day: dayKey(now), energy: 3, at: now }],
    practicesDone: [dayKey(now)],
    sessions: [8, 21, 12].map((h, i) => {
      const d = new Date(now);
      d.setHours(h, 0, 0, 0);
      return { id: `mm${i}`, brewerId: 'melitta', cupId: 'paper', startedAt: d.getTime(), elapsedMs: 400 * MIN, targetMs: 40 * MIN, status: 'done', coins: 0, quality: 'encorpado' } as Session;
    }),
    coins: 0,
  });
  let total = 0;
  for (const m of ms) {
    const got = first().claimMission(m.id, now);
    assert.equal(got, m.reward, m.id);
    assert.equal(first().claimMission(m.id, now), 0); // não resgata duas vezes
    total += got;
  }
  assert.equal(first().claimMission('all', now), 30);
  assert.equal(first().claimMission('all', now), 0);
  assert.equal(first().coins, total + 30);
  assert.equal(first().missionsDone, 3);
  assert.equal(first().missionBonusDays, 1);
});

test('equipar só funciona com item que a pessoa tem', () => {
  useApp.getState().equip('moka');
  assert.equal(useApp.getState().brewerId, 'melitta');
  useApp.getState().addCoins(5000);
  useApp.getState().buy('moka');
  useApp.getState().equip('moka');
  assert.equal(useApp.getState().brewerId, 'moka');
});

test('30 dias de sequência liberam a Chemex ao encerrar um copo', () => {
  const past = Array.from({ length: 29 }, (_, i) => fullSession(i + 1));
  useApp.setState({ sessions: past });
  assert.equal(useApp.getState().owned.includes('chemex'), false);
  const t0 = noon();
  useApp.getState().start(t0);
  useApp.getState().finish(t0 + 45 * MIN);
  assert.equal(useApp.getState().owned.includes('chemex'), true);
});

test('prática do dia só paga uma vez por dia, e artigo lido só uma vez', () => {
  useApp.getState().completePractice(5);
  useApp.getState().completePractice(5);
  assert.equal(useApp.getState().coins, 105);
  assert.deepEqual(useApp.getState().practicesDone, [dayKey(Date.now())]);
  assert.equal(useApp.getState().markRead('antifragil'), true);
  assert.equal(useApp.getState().markRead('antifragil'), false);
  assert.equal(useApp.getState().coins, 107);
});

test('apagar tudo mantém as configurações e não repete a introdução', () => {
  useApp.getState().setSettings({ language: 'es', goalMin: 60 });
  useApp.getState().addCoins(900);
  useApp.getState().resetAll();
  const st = useApp.getState();
  assert.equal(st.coins, 100);
  assert.equal(st.settings.language, 'es');
  assert.equal(st.settings.goalMin, 60);
  assert.equal(st.onboarded, true);
});

test('migração da versão 1: gatilhos viram chaves e quem já usava pula a introdução', () => {
  const migrate = useApp.persist.getOptions().migrate!;
  const old = {
    coins: 10,
    sessions: [{ id: 'a', trigger: 'Notificação' }, { id: 'b', trigger: 'Tédio' }, { id: 'c' }],
    settings: { goalMin: 90 },
  };
  const out = migrate(old, 1) as unknown as ReturnType<typeof useApp.getState>;
  assert.deepEqual(out.sessions.map((s) => s.trigger), ['notification', 'boredom', undefined]);
  assert.equal(out.settings.goalMin, 90);
  assert.equal(out.settings.language, 'pt');
  assert.equal(out.onboarded, true);
  const fresh = migrate({ sessions: [] }, 1) as unknown as ReturnType<typeof useApp.getState>;
  assert.equal(fresh.onboarded, false);
});

test('dicas de primeira vez: marcar não repete, e quem já tem copos não as vê', () => {
  useApp.getState().markTip('coins');
  useApp.getState().markTip('coins');
  assert.deepEqual(useApp.getState().seenTips, ['coins']);
});

test('no modo Pomodoro o copo tem 25 minutos, vira sessão de foco e a pausa vem depois', () => {
  const t0 = 5_000_000;
  useApp.getState().setSettings({ focusMode: 'pomodoro' });
  assert.equal(useApp.getState().start(t0), true);
  assert.equal(useApp.getState().active?.targetMs, 25 * MIN);
  assert.equal(useApp.getState().active?.pomodoro, true);

  const id = useApp.getState().finish(t0 + 25 * MIN + 5_000)!;
  const session = useApp.getState().sessions.find((s) => s.id === id)!;
  assert.equal(session.pomodoro, true);
  assert.equal(session.status, 'done');

  // Primeiro foco do dia: pausa curta de 5 minutos.
  const t1 = t0 + 26 * MIN;
  useApp.getState().startRest(t1);
  assert.equal(useApp.getState().rest?.targetMs, 5 * MIN);
  assert.equal(useApp.getState().rest?.long, false);

  // Começar o próximo foco encerra a pausa.
  assert.equal(useApp.getState().start(t1 + MIN), true);
  assert.equal(useApp.getState().rest, null);
});

test('no modo café nada muda: o tempo é o da cafeteira e a sessão não é de foco', () => {
  const t0 = 7_000_000;
  assert.equal(useApp.getState().settings.focusMode, 'coffee');
  useApp.getState().start(t0);
  assert.equal(useApp.getState().active?.pomodoro, undefined);
  const id = useApp.getState().finish(t0 + 40 * MIN + 5_000)!;
  assert.equal(useApp.getState().sessions.find((s) => s.id === id)?.pomodoro, undefined);
});

test('os tempos do Pomodoro vêm das configurações e valores absurdos são saneados', () => {
  const t0 = 9_000_000;
  useApp.getState().setSettings({ focusMode: 'pomodoro', pomodoro: { focusMin: 50, breakMin: 10, longBreakMin: 30, cycle: 2 } });
  useApp.getState().start(t0);
  assert.equal(useApp.getState().active?.targetMs, 50 * MIN);
  useApp.getState().finish(t0 + 50 * MIN + 5_000);
  useApp.getState().startRest(t0 + 51 * MIN);
  assert.equal(useApp.getState().rest?.targetMs, 10 * MIN);

  useApp.getState().setSettings({ pomodoro: { focusMin: 9999, breakMin: 0, longBreakMin: 30, cycle: 2 } });
  assert.deepEqual(useApp.getState().settings.pomodoro, { focusMin: 120, breakMin: 1, longBreakMin: 30, cycle: 2 });
});

test('moedas pelo tempo bloqueado: o primeiro uso só marca o início e dias anteriores não rendem', () => {
  const t = new Date(2026, 10, 10, 9, 0).getTime();
  const dayStart = (back: number) => new Date(2026, 10, 10 - back).getTime();
  const usage = (back: number) => ({ dayStart: dayStart(back), unlocks: 30, locks: 30, screenMs: 6 * 3_600_000 });
  assert.equal(useApp.getState().creditPassive([usage(1), usage(2)], t), 0);
  assert.equal(useApp.getState().passive.since, '2026-11-10');
  assert.equal(useApp.getState().coins, 100);
  // um dia depois, o dia 10 já terminou: 24 h - 6 h de tela - 6 h de sono = 12 h = 72 moedas
  assert.equal(useApp.getState().creditPassive([usage(0), usage(1)], t + DAY), 72);
  assert.equal(useApp.getState().coins, 172);
  assert.deepEqual(useApp.getState().passive.notice, { coins: 72 });
  // abrir de novo não paga duas vezes
  assert.equal(useApp.getState().creditPassive([usage(0), usage(1)], t + DAY), 0);
  assert.equal(useApp.getState().coins, 172);
  useApp.getState().dismissPassiveNotice();
  assert.equal(useApp.getState().passive.notice, null);
});

test('moedas pelo tempo bloqueado: com o ajuste desligado nada acontece, e um sono maior rende menos', () => {
  const t = new Date(2026, 10, 10, 9, 0).getTime();
  const day = (back: number) => ({ dayStart: new Date(2026, 10, 10 - back).getTime(), unlocks: 30, locks: 30, screenMs: 14 * 3_600_000 });
  useApp.getState().setSettings({ passiveCoins: false });
  assert.equal(useApp.getState().creditPassive([day(0)], t + DAY), 0);
  assert.equal(useApp.getState().passive.since, null);
  useApp.getState().setSettings({ passiveCoins: true, sleepMin: 540 });
  useApp.getState().creditPassive([], t);
  // 24 h - 14 h de tela = 10 h bloqueadas; com 9 h de sono sobra 1 h = 6 moedas
  assert.equal(useApp.getState().creditPassive([day(0)], t + DAY), 6);
});

test('os lembretes diários (frase da manhã e check-in) vêm ligados em quem instala agora', () => {
  assert.equal(DEFAULT_SETTINGS.dailyMorning, true);
  assert.equal(DEFAULT_SETTINGS.dailyCheckin, true);
});

test('latte art: guarda só a melhor nota de cada desenho', () => {
  assert.equal(useApp.getState().recordLatte('heart', 60), true);
  assert.equal(useApp.getState().recordLatte('heart', 50), false);
  assert.equal(useApp.getState().recordLatte('heart', 60), false);
  assert.equal(useApp.getState().recordLatte('heart', 72), true);
  assert.equal(useApp.getState().recordLatte('tulip', 10), true);
  assert.deepEqual(useApp.getState().latteBest, { heart: 72, tulip: 10 });
});

test('novidades: quem instala agora não vê o aviso, quem já usava o app vê uma vez', () => {
  useApp.setState({ onboarded: false, seenRelease: null });
  useApp.getState().setOnboarded(true);
  assert.equal(useApp.getState().seenRelease, LATEST_RELEASE);

  useApp.setState({ onboarded: true, seenRelease: null }); // atualizou de uma versão sem o aviso
  assert.equal(shouldShowWhatsNew({ onboarded: true, tutorialDone: true, seenRelease: useApp.getState().seenRelease }), true);
  useApp.getState().markReleaseSeen();
  assert.equal(useApp.getState().seenRelease, LATEST_RELEASE);
});

test('refazer a introdução pelos ajustes não apaga o que a pessoa já viu', () => {
  useApp.setState({ onboarded: true, seenRelease: 'r1' });
  useApp.getState().setOnboarded(false);
  useApp.getState().setOnboarded(true);
  assert.equal(useApp.getState().seenRelease, 'r1');
});
