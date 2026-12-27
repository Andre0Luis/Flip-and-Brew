// Sons do simulador de latte art (sintetizados por scripts/gen-sounds.py). Falhar em tocar nunca atrapalha o desenho.
import { Platform } from 'react-native';
import { latteSounds, type LatteSounds } from './latteSounds';

export function createLatteSounds(): LatteSounds {
  return latteSounds(() => {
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
    return players;
  });
}
