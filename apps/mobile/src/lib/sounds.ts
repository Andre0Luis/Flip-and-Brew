// Sons do simulador de latte art (sintetizados por scripts/gen-sounds.py). Falhar em tocar nunca atrapalha o desenho.
import { Platform } from 'react-native';
import type { AudioPlayer } from 'expo-audio';

export type LatteSounds = {
  /** leite caindo, em repetição, até `stop` */
  pour(): void;
  stop(): void;
  /** o toque do fim: bom (duas estrelas ou mais) ou suave */
  result(good: boolean): void;
  dispose(): void;
};

const SILENT: LatteSounds = { pour: () => {}, stop: () => {}, result: () => {}, dispose: () => {} };

export function createLatteSounds(): LatteSounds {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const audio = require('expo-audio') as typeof import('expo-audio');
    // Mistura com a música de quem estiver ouvindo e respeita o silencioso do iPhone.
    if (Platform.OS !== 'web') void audio.setAudioModeAsync({ playsInSilentMode: false, interruptionMode: 'mixWithOthers' }).catch(() => {});
    const players = {
      pour: audio.createAudioPlayer(require('../../assets/sounds/latte-pour.wav')),
      good: audio.createAudioPlayer(require('../../assets/sounds/latte-good.wav')),
      soft: audio.createAudioPlayer(require('../../assets/sounds/latte-soft.wav')),
    };
    players.pour.loop = true;
    players.pour.volume = 0.7;
    const run = (fn: () => void) => {
      try {
        fn();
      } catch {
        // sem áudio, o simulador segue mudo
      }
    };
    const start = (p: AudioPlayer) =>
      run(() => {
        void p.seekTo(0);
        p.play();
      });
    return {
      pour: () => start(players.pour),
      stop: () => run(() => players.pour.pause()),
      result: (good) => start(good ? players.good : players.soft),
      dispose: () => run(() => Object.values(players).forEach((p) => p.remove())),
    };
  } catch {
    return SILENT;
  }
}
