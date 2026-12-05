#!/usr/bin/env python3
"""Gera os sons do simulador de latte art (assets/sounds). Tudo é sintetizado aqui: não há áudio de terceiros.

Uso, em apps/mobile: python3 scripts/gen-sounds.py
"""
import math
import os
import random
import struct
import wave

RATE = 22050
OUT = os.path.join(os.path.dirname(__file__), '..', 'assets', 'sounds')


def save(name, samples):
    peak = max(1e-9, max(abs(x) for x in samples))
    gain = min(1.0, 0.8 / peak)
    os.makedirs(OUT, exist_ok=True)
    with wave.open(os.path.join(OUT, name), 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(RATE)
        w.writeframes(b''.join(struct.pack('<h', int(x * gain * 32767)) for x in samples))


def pour(seconds=1.6, fade=0.2):
    """Leite caindo: chiado grave mais bolhas curtas que sobem de tom. O fim se mistura ao começo para repetir sem emenda."""
    rnd = random.Random(7)
    n = int(RATE * (seconds + fade))
    low = lower = 0.0
    out = []
    for i in range(n):
        white = rnd.uniform(-1, 1)
        low += 0.22 * (white - low)
        lower += 0.02 * (low - lower)
        swell = 1 + 0.18 * math.sin(2 * math.pi * 5 * i / RATE) + 0.1 * math.sin(2 * math.pi * 11 * i / RATE)
        out.append((low - lower) * 0.55 * swell)
    for _ in range(int(55 * (seconds + fade))):
        start = rnd.randrange(n)
        length = int(RATE * rnd.uniform(0.012, 0.045))
        freq = rnd.uniform(240, 900)
        amp = rnd.uniform(0.05, 0.2)
        phase = 0.0
        for j in range(min(length, n - start)):
            k = j / length
            phase += 2 * math.pi * freq * (1 + 0.9 * k) / RATE
            out[start + j] += amp * math.sin(phase) * math.sin(math.pi * k) * (1 - k)
    size, cross = int(RATE * seconds), int(RATE * fade)
    body = out[:size]
    for i in range(cross):
        k = i / cross
        body[i] = out[i] * k + out[size + i] * (1 - k)
    return body


def notes(seq, seconds):
    """Notas de sino: (início em segundos, frequência, volume)."""
    out = [0.0] * int(RATE * seconds)
    for start, freq, amp in seq:
        s = int(RATE * start)
        for i in range(len(out) - s):
            t = i / RATE
            env = min(1.0, t / 0.006) * math.exp(-t * 6)
            out[s + i] += amp * env * (math.sin(2 * math.pi * freq * t) + 0.35 * math.sin(2 * math.pi * freq * 2.01 * t) * math.exp(-t * 5))
    tail = int(RATE * 0.05)
    for i in range(tail):
        out[-1 - i] *= i / tail
    return out


save('latte-pour.wav', pour())
save('latte-good.wav', notes([(0.0, 659.25, 0.5), (0.11, 830.61, 0.45), (0.22, 987.77, 0.5), (0.34, 1318.5, 0.35)], 1.1))
save('latte-soft.wav', notes([(0.0, 440.0, 0.4), (0.16, 349.23, 0.4)], 0.8))
