import { test } from 'node:test';
import assert from 'node:assert/strict';
import { latteSounds, type Player } from './latteSounds';

/** Imita o expo-audio no celular: `remove` não para o som, só `pause` ou `release`. */
function fakeAudio() {
  const playing = new Set<Player>();
  const alive = new Set<Player>();
  const make = (): Player => {
    const p: Player = {
      play: () => void playing.add(p),
      pause: () => void playing.delete(p),
      seekTo: async () => {},
      remove: () => {},
      release: () => {
        playing.delete(p);
        alive.delete(p);
      },
    };
    alive.add(p);
    return p;
  };
  return { playing, alive, create: () => ({ pour: make(), good: make(), soft: make() }) };
}

test('trocar de copo no meio do despejo não acumula sons', () => {
  const audio = fakeAudio();
  for (let i = 0; i < 5; i++) {
    const s = latteSounds(audio.create);
    s.pour();
    assert.equal(audio.playing.size, 1, `copo ${i + 1}`);
    s.dispose();
    assert.equal(audio.playing.size, 0, `copo ${i + 1} descartado`);
  }
  assert.equal(audio.alive.size, 0);
});

test('chamar o leite duas vezes toca um som só, e parar cala', () => {
  const audio = fakeAudio();
  const s = latteSounds(audio.create);
  s.pour();
  s.pour();
  assert.equal(audio.playing.size, 1);
  s.stop();
  assert.equal(audio.playing.size, 0);
});

test('depois de descartado, volta a tocar com tocadores novos', () => {
  const audio = fakeAudio();
  const s = latteSounds(audio.create);
  s.dispose();
  s.stop();
  assert.equal(audio.alive.size, 0);
  s.pour();
  assert.equal(audio.playing.size, 1);
  s.dispose();
  assert.equal(audio.playing.size, 0);
});

test('uma falha ao soltar um tocador não deixa os outros tocando', () => {
  const audio = fakeAudio();
  const s = latteSounds(() => {
    const p = audio.create();
    p.pour.remove = () => {
      throw new Error('falhou');
    };
    return p;
  });
  s.pour();
  s.result(true);
  s.dispose();
  assert.equal(audio.alive.size, 0);
});

test('sem áudio no aparelho, segue mudo', () => {
  const s = latteSounds(() => {
    throw new Error('sem módulo');
  });
  s.pour();
  s.result(false);
  s.stop();
  s.dispose();
});
