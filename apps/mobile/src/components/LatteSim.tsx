import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { LatteCup } from '@/art/LatteCup';
import { Bar, Button, Txt } from '@/components/ui';
import { useI18n, type Key } from '@/i18n';
import { LATTE_SHAPES } from '@/data/latteShapes';
import type { PatternId, Result } from '@/lib/latte';
import { guideMarks, type DemoStepId } from '@/lib/latteDemo';
import { createLatteGesture, type PourStatus } from '@/lib/latteGesture';
import { createLatteSounds } from '@/lib/sounds';
import { useApp } from '@/store/useApp';

/**
 * Simulador de latte art. O dedo é o bico da jarra: parado, a poça cresce; andando rápido, o traço afina.
 * Cada copo aceita um despejo só; ao soltar o dedo (ou acabar o leite) a nota sai. Para outro copo, troque a `key`.
 */
export function LatteSim({
  pattern,
  guide,
  size,
  onDone,
  onPouring,
  onRetry,
}: {
  pattern: PatternId;
  guide: boolean;
  size: number;
  /** a nota e o desenho que ficou no copo (caminho SVG) */
  onDone: (r: Result, milk: string) => void;
  /** avisa a tela para travar a rolagem enquanto o dedo despeja */
  onPouring: (pouring: boolean) => void;
  /** outro copo: o botão aparece logo abaixo do copo assim que o despejo termina */
  onRetry: () => void;
}) {
  const { t } = useI18n();
  const [milk, setMilk] = useState('');
  const [left, setLeft] = useState(1);
  const [marks] = useState(() => guideMarks(pattern));
  const [cue, setCue] = useState<DemoStepId>(marks[0].steps[0]);
  const [status, setStatus] = useState<PourStatus>('idle');
  const soundOn = useApp((s) => s.settings.latteSound);
  const [sounds] = useState(createLatteSounds);
  useEffect(() => {
    onPouring(status === 'pouring');
    return () => onPouring(false);
  }, [status, onPouring]);
  useEffect(() => sounds.dispose, [sounds]);
  useEffect(() => {
    if (soundOn && status === 'pouring') sounds.pour();
    else sounds.stop();
  }, [sounds, soundOn, status]);
  // O gesto guarda estado mutável, então nasce uma vez (inicializador preguiçoso) e fica fora das regras do compilador.
  const [gesture] = useState(() => createLatteGesture({ onStatus: setStatus, onMilk: setMilk, onLeft: setLeft, onCue: setCue, onDone }, { size, pattern }));
  useEffect(() => {
    const done = (r: Result, path: string) => {
      if (soundOn) sounds.result(r.stars >= 2);
      onDone(r, path);
    };
    gesture.update({ size, pattern }, { onStatus: setStatus, onMilk: setMilk, onLeft: setLeft, onCue: setCue, onDone: done });
  }, [gesture, size, pattern, onDone, sounds, soundOn]);
  useEffect(() => gesture.dispose, [gesture]);

  const over = status === 'done' || status === 'empty';
  return (
    <View style={{ alignItems: 'center', gap: 10 }}>
      <View {...gesture.panHandlers} accessible accessibilityLabel={t('latte.a11yCup')} style={{ width: size, height: size }}>
        <LatteCup size={size} milk={milk} guide={guide && !over ? { shape: LATTE_SHAPES[pattern], marks, step: cue } : undefined} />
      </View>
      {over ? (
        <View style={{ alignSelf: 'stretch', gap: 6 }}>
          {status === 'empty' && (
            <Txt v="small" color="muted" style={{ textAlign: 'center' }}>
              {t('latte.empty')}
            </Txt>
          )}
          <Button label={t('latte.retry')} onPress={onRetry} />
        </View>
      ) : (
        <View style={{ alignSelf: 'stretch', gap: 6 }}>
          <Txt v="body" style={{ textAlign: 'center' }} accessibilityLiveRegion="polite">
            {t(`latte.demo.${pattern}.${cue}` as Key)}
          </Txt>
          <Txt v="label" color="muted">
            {t('latte.milkLeft')}
          </Txt>
          <Bar pct={left} />
        </View>
      )}
    </View>
  );
}
