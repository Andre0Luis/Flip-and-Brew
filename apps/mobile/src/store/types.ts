import type { Quality } from '@/lib/brew';
import type { PomoConfig } from '@/lib/pomodoro';

export type Session = {
  id: string;
  brewerId: string;
  cupId: string;
  startedAt: number;
  elapsedMs: number;
  targetMs: number;
  status: 'done' | 'interrupted';
  coins: number;
  quality: Quality;
  trigger?: string; // chave neutra: notification, boredom, work, habit ou other
  /** copo de foco do modo Pomodoro (25 min) */
  pomodoro?: boolean;
  mood?: number;
};

/** Check-in diário: energia do dia em xícaras de café, de 1 (vazia) a 5 (cheia). Um por dia. */
export type Checkin = { day: string; energy: number; at: number };

/**
 * Perfil opcional da pessoa. Tudo é facultativo; as preferências de café são chaves neutras (nunca texto traduzido).
 * Fica no aparelho e, com conta, vai no backup junto com o progresso.
 */
export type Profile = {
  name?: string;
  phone?: string;
  age?: number;
  /** café favorito, em texto livre */
  favorite?: string;
  /** método de preparo preferido (chave de lib/profile.ts) */
  method?: string;
  roast?: string;
  grind?: string;
  body?: string;
  acidity?: string;
  flavors?: string[];
};

export type ActiveBrew = { brewerId: string; cupId: string; /** ausente em copos iniciados antes dos pacotes de café */ packId?: string; startedAt: number; targetMs: number; /** copo de foco do modo Pomodoro */ pomodoro?: boolean };

export type ThemeMode = 'system' | 'light' | 'dark';
export type Language = 'pt' | 'en' | 'es';

export type Settings = {
  language: Language;
  goalMin: number;
  themeMode: ThemeMode;
  /** iniciar o copo ao virar o celular para baixo na tela Início */
  autoStart: boolean;
  /** copos de 1 minuto, para testar */
  quickBrew: boolean;
  /** aviso silencioso quando o copo enche */
  notifyOnDone: boolean;
  /** notificação de manhã com a frase do dia e a pergunta "como você está se sentindo" */
  dailyMorning: boolean;
  /** lembrete de tarde ou à noite para fazer o check-in do dia (não avisa se já foi feito) */
  dailyCheckin: boolean;
  /** hora cheia dos dois lembretes (limites em lib/reminders.ts) */
  morningHour: number;
  checkinHour: number;
  /** dá moedas pelo tempo com a tela bloqueada, depois do sono mínimo (só Android, com o acesso ao uso) */
  passiveCoins: boolean;
  /** sono mínimo descontado todo dia do tempo bloqueado, em minutos (limites em lib/passive.ts) */
  sleepMin: number;
  /** o tempo com a tela bloqueada conta como offline nos registros (lib/offline.ts), com o acesso ao uso */
  autoOffline: boolean;
  /** o total automático da semana também vai para o ranking */
  rankAuto: boolean;
  /** aviso ao chegar a 100 desbloqueios no dia (só Android) */
  notifyUnlocks: boolean;
  /** resumo do dia às 20h */
  notifyReport: boolean;
  /** aviso de curtida ou comentário novo, sem dizer de quem */
  notifyCommunity: boolean;
  /** aviso fixo na barra com o nível do copo (só Android) */
  cupNotification: boolean;
  /** sons no simulador de latte art */
  latteSound: boolean;
  /** modo do botão de começar no Início: café (tempo da cafeteira) ou pomodoro (25 min de foco) */
  focusMode: 'coffee' | 'pomodoro';
  /** tempos do Pomodoro, ajustáveis em Ajustes */
  pomodoro: PomoConfig;
  /** escurece a tela enquanto o copo está em andamento (desligado por padrão) */
  dimDuringBrew: boolean;
  /** +1 ou -1 quando o eixo z do acelerômetro aponta para cima; 0 usa o padrão da plataforma */
  faceUpSign: -1 | 0 | 1;
};
