import React, { useState } from 'react';
import { View, useWindowDimensions } from 'react-native';
import { Bar, Button, Card, Chip, Header, Screen, Segmented, Txt } from '@/components/ui';
import { LatteDemo } from '@/components/LatteDemo';
import { LatteSim } from '@/components/LatteSim';
import { TopStatus } from '@/components/TopStatus';
import { LESSON_IDS, isPattern, lessonText } from '@/data/latte';
import { useI18n, type Key } from '@/i18n';
import { PATTERNS, type Parts, type PatternId, type Result } from '@/lib/latte';
import { useApp } from '@/store/useApp';

/** Aprender (leitura), Assistir (tutorial acompanhado, o app despeja sozinho) e Treinar (simulador). */
type Mode = 'learn' | 'watch' | 'practice';
/** Quais partes da nota valem para cada desenho (as demais têm peso zero). */
const SHOWN: Record<PatternId, (keyof Parts)[]> = {
  heart: ['size', 'center', 'symmetry', 'pull', 'pools'],
  tulip: ['size', 'center', 'symmetry', 'pull', 'pools'],
  rosetta: ['size', 'center', 'symmetry', 'pull', 'wiggle'],
};

export default function Latte() {
  const { lang, t } = useI18n();
  const { width } = useWindowDimensions();
  const coins = useApp((s) => s.coins);
  const best = useApp((s) => s.latteBest);
  const record = useApp((s) => s.recordLatte);
  const sound = useApp((s) => s.settings.latteSound);
  const setSettings = useApp((s) => s.setSettings);
  const [mode, setMode] = useState<Mode>('learn');
  const [pattern, setPattern] = useState<PatternId>('heart');
  const [guide, setGuide] = useState(true);
  const [round, setRound] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  const [newBest, setNewBest] = useState(false);
  const [pouring, setPouring] = useState(false);
  const size = Math.min(width - 40, 380);

  const restart = (p?: PatternId) => {
    if (p) setPattern(p);
    setResult(null);
    setNewBest(false);
    setRound((n) => n + 1);
  };
  const done = (r: Result) => {
    setResult(r);
    setNewBest(r.score > 0 && record(pattern, r.score));
  };

  return (
    <Screen ads scrollLocked={pouring}>
      <Header title={t('latte.title')} right={<TopStatus coins={coins} />} />
      <Txt v="body" color="muted">
        {t('latte.intro')}
      </Txt>
      <Segmented<Mode>
        options={[
          { value: 'learn', label: t('latte.learn') },
          { value: 'watch', label: t('latte.watch') },
          { value: 'practice', label: t('latte.practice') },
        ]}
        value={mode}
        onChange={setMode}
      />

      {mode === 'learn' ? (
        LESSON_IDS.map((id) => {
          const l = lessonText(lang, id);
          return (
            <Card key={id} style={{ gap: 10 }}>
              <Txt v="title">{l.title}</Txt>
              <Txt v="small" color="muted">
                {l.summary}
              </Txt>
              <Txt v="label" color="muted">
                {t('latte.steps')}
              </Txt>
              {l.steps.map((s, i) => (
                <View key={s} style={{ flexDirection: 'row', gap: 10 }}>
                  <Txt v="num" style={{ fontSize: 15, width: 22 }}>
                    {i + 1}
                  </Txt>
                  <Txt v="body" style={{ flex: 1 }}>
                    {s}
                  </Txt>
                </View>
              ))}
              <Txt v="label" color="muted">
                {t('latte.tips')}
              </Txt>
              {l.tips.map((s) => (
                <Txt key={s} v="small" color="muted">
                  {s}
                </Txt>
              ))}
              {isPattern(id) && (
                <>
                  <Button
                    label={t('latte.demo.watchIt')}
                    tone="quiet"
                    onPress={() => {
                      restart(id);
                      setMode('watch');
                    }}
                  />
                  <Button
                    label={t('latte.tryIt')}
                    onPress={() => {
                      restart(id);
                      setMode('practice');
                    }}
                  />
                </>
              )}
            </Card>
          );
        })
      ) : mode === 'watch' ? (
        <>
          <Txt v="small" color="muted">
            {t('latte.demo.intro')}
          </Txt>
          <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
            {PATTERNS.map((p) => (
              <Chip key={p} label={t(`latte.pattern.${p}` as Key)} on={pattern === p} onPress={() => restart(p)} />
            ))}
            <Chip label={t('latte.guide')} on={guide} onPress={() => setGuide((g) => !g)} />
            <Chip label={t('latte.sound')} on={sound} onPress={() => setSettings({ latteSound: !sound })} />
          </View>
          <LatteDemo
            key={`${pattern}-${round}`}
            pattern={pattern}
            guide={guide}
            size={size}
            onPractice={() => {
              restart();
              setMode('practice');
            }}
          />
        </>
      ) : (
        <>
          <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
            {PATTERNS.map((p) => (
              <Chip key={p} label={t(`latte.pattern.${p}` as Key)} on={pattern === p} onPress={() => restart(p)} />
            ))}
            <Chip label={t('latte.guide')} on={guide} onPress={() => setGuide((g) => !g)} />
            <Chip label={t('latte.sound')} on={sound} onPress={() => setSettings({ latteSound: !sound })} />
          </View>
          <View style={{ alignItems: 'center' }}>
            <LatteSim key={`${pattern}-${round}`} pattern={pattern} guide={guide} size={size} onDone={done} onPouring={setPouring} />
          </View>

          {result && (
            <Card style={{ gap: 10 }}>
              <View style={{ flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' }}>
                <Txt v="numBig">{t('latte.score', { n: result.score })}</Txt>
                <Txt v="small" color="muted">
                  {t('latte.best', { n: best[pattern] ?? 0 })}
                </Txt>
              </View>
              {newBest && (
                <Txt v="small" color="good" accessibilityLiveRegion="polite">
                  {t('latte.newBest')}
                </Txt>
              )}
              {SHOWN[pattern].map((k) => (
                <View key={k} style={{ gap: 4 }}>
                  <Txt v="small" color="muted">
                    {t(`latte.part.${k}` as Key)}
                  </Txt>
                  <Bar pct={result.parts[k]} />
                </View>
              ))}
              <Txt v="body">{t(`latte.tip.${result.tip}` as Key)}</Txt>
            </Card>
          )}
          <Button label={t('latte.reset')} tone={result ? 'accent' : 'quiet'} onPress={() => restart()} />
        </>
      )}
    </Screen>
  );
}
