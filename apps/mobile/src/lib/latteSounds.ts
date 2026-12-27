// Regras dos sons do latte art, sem depender do áudio nativo (testável). Quem liga ao expo-audio é o sounds.ts.

/** O pedaço do AudioPlayer que o simulador usa. */
export type Player = {
  play(): void;
  pause(): void;
  seekTo(seconds: number): Promise<void>;
  remove(): void;
  release(): void;
};
export type Players = { pour: Player; good: Player; soft: Player };

export type LatteSounds = {
  /** leite caindo, em repetição, até `stop` */
  pour(): void;
  stop(): void;
  /** o toque do fim: bom (duas estrelas ou mais) ou suave */
  result(good: boolean): void;
  /** cala e solta os tocadores; tocar de novo depois cria outros */
  dispose(): void;
};

const attempt = (fn: () => void) => {
  try {
    fn();
  } catch {
    // sem áudio, o simulador segue mudo
  }
};

export function latteSounds(create: () => Players): LatteSounds {
  let players: Players | null = null;
  const load = () => (players ??= create());
  const start = (pick: (p: Players) => Player) =>
    attempt(() => {
      const p = pick(load());
      p.seekTo(0).catch(() => {});
      p.play();
    });
  attempt(load); // já deixa carregado, para o som sair junto com o primeiro toque
  return {
    pour: () => start((p) => p.pour),
    stop: () => attempt(() => players?.pour.pause()),
    result: (good) => start((p) => (good ? p.good : p.soft)),
    dispose: () => {
      const old = players;
      players = null;
      if (!old) return;
      for (const p of Object.values(old)) {
        // No celular, `remove` só tira o tocador da lista do expo-audio: sem `pause`, o som em repetição
        // continua, e cada copo novo soma mais um por cima. `release` solta o tocador nativo na hora.
        attempt(() => p.pause());
        attempt(() => p.remove());
        attempt(() => p.release());
      }
    },
  };
}
