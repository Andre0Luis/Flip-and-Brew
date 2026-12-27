import React, { useEffect, useState } from 'react';
import { Pressable, View } from 'react-native';
import { useIsFocused } from 'expo-router';
import { LatteCup } from '@/art/LatteCup';
import { Bar, Button, Chip, Txt } from '@/components/ui';
import { useI18n, type Key } from '@/i18n';
import { DEMO_DT, buildDemo, frameAt } from '@/lib/latteDemo';
import { GUIDE, type PatternId } from '@/lib/latte';
import { createLatteSounds } from '@/lib/sounds';
import { useTheme } from '@/theme/ThemeProvider';
import { useApp } from '@/store/useApp';

/**
 * Tutorial acompanhado: o app despeja sozinho, como num vídeo, e a legenda diz o que a mão está fazendo.
 * Dá para pausar, ver em câmera lenta e pular para um passo. Para outro desenho, troque a `key`.
 */
export function LatteDemo({ pattern, guide, size, onPractice }: { pattern: PatternId; guide: boolean; size: number; onPractice: () => void }) {
  const { t } = useI18n();
  const { c, r } = useTheme();
  const [demo] = useState(() => buildDemo(pattern));
  const [ms, setMs] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [slow, setSlow] = useState(false);
  const soundOn = useApp((s) => s.settings.latteSound);
  const [sounds] = useState(createLatteSounds);
  const running = playing && ms < demo.total;
  // A aba continua montada ao trocar de tela: sem isto o leite seguiria soando fora dela.
  const audible = useIsFocused() && soundOn && running;

  useEffect(() => {
    if (!running) return;
    const step = DEMO_DT * (slow ? 0.4 : 1);
    const id = setInterval(() => setMs((m) => Math.min(demo.total, m + step)), DEMO_DT);
    return () => clearInterval(id);
  }, [running, slow, demo.total]);
  useEffect(() => sounds.dispose, [sounds]);
  useEffect(() => {
    if (audible) sounds.pour();
    else sounds.stop();
  }, [sounds, audible]);

  const f = frameAt(demo, ms);
  const current = demo.steps[f.step];
  const caption = f.done ? t('latte.demo.done', { n: demo.result.score }) : t(`latte.demo.${pattern}.${current.id}` as Key);
  const toggle = () => {
    if (ms >= demo.total) setMs(0);
    setPlaying((p) => (ms >= demo.total ? true : !p));
  };
  const seek = (at: number) => {
    setMs(at);
    setPlaying(true);
  };

  return (
    <View style={{ alignItems: 'center', gap: 12, alignSelf: 'stretch' }}>
      <View accessible accessibilityLabel={t('latte.demo.a11y')} style={{ width: size, height: size }}>
        <LatteCup size={size} milk={f.milk} cut={f.cut} guide={guide ? GUIDE[pattern] : undefined} spout={f.spout} />
      </View>
      <View style={{ alignSelf: 'stretch', gap: 8 }}>
        <Txt v="title" style={{ textAlign: 'center' }} accessibilityLiveRegion="polite">
          {caption}
        </Txt>
        <Bar pct={demo.total ? ms / demo.total : 0} />
        <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
          <Button
            label={f.done ? t('latte.demo.replay') : playing ? t('latte.demo.pause') : t('latte.demo.play')}
            tone="dark"
            onPress={toggle}
            style={{ flex: 1, paddingVertical: 11 }}
          />
          <Chip label={t('latte.demo.slow')} on={slow} onPress={() => setSlow((s) => !s)} />
        </View>
      </View>

      <View style={{ alignSelf: 'stretch', gap: 6 }}>
        <Txt v="label" color="muted">
          {t('latte.steps')}
        </Txt>
        {demo.steps.map((s, i) => {
          const on = !f.done && i === f.step;
          return (
            <Pressable
              key={s.id}
              accessibilityRole="button"
              accessibilityState={{ selected: on }}
              onPress={() => seek(s.at)}
              style={{ flexDirection: 'row', gap: 10, padding: 10, borderRadius: r.md, backgroundColor: on ? c.soft : 'transparent' }}
            >
              <Txt v="num" color={on ? 'accent' : 'muted'} style={{ fontSize: 15, width: 22 }}>
                {i + 1}
              </Txt>
              <Txt v="body" color={on ? 'fg' : 'muted'} style={{ flex: 1 }}>
                {t(`latte.demo.${pattern}.${s.id}` as Key)}
              </Txt>
            </Pressable>
          );
        })}
      </View>
      {f.done && <Button label={t('latte.tryIt')} onPress={onPractice} style={{ alignSelf: 'stretch' }} />}
    </View>
  );
}
