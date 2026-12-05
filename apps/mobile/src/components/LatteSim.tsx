import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { LatteCup } from '@/art/LatteCup';
import { Bar, Txt } from '@/components/ui';
import { useI18n, type Key } from '@/i18n';
import { GUIDE, type PatternId, type Result } from '@/lib/latte';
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
}: {
  pattern: PatternId;
  guide: boolean;
  size: number;
  onDone: (r: Result) => void;
  /** avisa a tela para travar a rolagem enquanto o dedo despeja */
  onPouring: (pouring: boolean) => void;
}) {
  const { t } = useI18n();
  const [milk, setMilk] = useState('');
  const [left, setLeft] = useState(1);
  const [cut, setCut] = useState('');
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
  const [gesture] = useState(() => createLatteGesture({ onStatus: setStatus, onMilk: setMilk, onLeft: setLeft, onCut: setCut, onDone }, { size, pattern }));
  useEffect(() => {
    const done = (r: Result) => {
      if (soundOn) sounds.result(r.stars >= 2);
      onDone(r);
    };
    gesture.update({ size, pattern }, { onStatus: setStatus, onMilk: setMilk, onLeft: setLeft, onCut: setCut, onDone: done });
  }, [gesture, size, pattern, onDone, sounds, soundOn]);
  useEffect(() => gesture.dispose, [gesture]);

  const hint =
    status === 'empty' ? t('latte.empty') : status === 'idle' ? t('latte.touchHint') : status === 'pouring' ? t('latte.pouring') : t(`latte.hint.${pattern}` as Key);
  return (
    <View style={{ alignItems: 'center', gap: 10 }}>
      <View {...gesture.panHandlers} accessible accessibilityLabel={t('latte.a11yCup')} style={{ width: size, height: size }}>
        <LatteCup size={size} milk={milk} cut={cut} guide={guide ? GUIDE[pattern] : undefined} />
      </View>
      <View style={{ alignSelf: 'stretch', gap: 6 }}>
        <Txt v="small" color="muted" style={{ textAlign: 'center' }} accessibilityLiveRegion="polite">
          {hint}
        </Txt>
        <Txt v="label" color="muted">
          {t('latte.milkLeft')}
        </Txt>
        <Bar pct={left} />
      </View>
    </View>
  );
}
