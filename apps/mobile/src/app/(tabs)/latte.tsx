import React, { useState } from 'react';
import { View, useWindowDimensions } from 'react-native';
import { Bar, Button, Card, Chip, Header, Screen, Segmented, Txt } from '@/components/ui';
import { LatteCup } from '@/art/LatteCup';
import { LatteDemo } from '@/components/LatteDemo';
import { LatteSim } from '@/components/LatteSim';
import { TopStatus } from '@/components/TopStatus';
import { LESSON_IDS, isPattern, lessonText } from '@/data/latte';
import { LATTE_SHAPES } from '@/data/latteShapes';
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
  const [drawn, setDrawn] = useState('');
  const [newBest, setNewBest] = useState(false);
  const [pouring, setPouring] = useState(false);
  const size = Math.min(width - 40, 380);

  const num = (n: number) => String(n).replace('.', lang === 'en' ? '.' : ',');
  const restart = (p?: PatternId) => {
    if (p) setPattern(p);
    setResult(null);
    setNewBest(false);
    setRound((n) => n + 1);
  };
  const done = (r: Result, milk: string) => {
    setResult(r);
    setDrawn(milk);
    setNewBest(r.score > 0 && record(pattern, r.score));
  };

  return (
    <Screen ads scrollLocked={pouring}>
      <Header title={t('latte.title')} right={<TopStatus coins={coins} />} />
      {mode === 'learn' && (
        <Txt v="body" color="muted">
          {t('latte.intro')}
        </Txt>
      )}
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
              {isPattern(id) && (
                <View style={{ alignItems: 'center' }}>
                  <LatteCup size={Math.min(size, 240)} milk={LATTE_SHAPES[id]} />
                </View>
              )}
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
            <LatteSim key={`${pattern}-${round}`} pattern={pattern} guide={guide} size={size} onDone={done} onPouring={setPouring} onRetry={() => restart()} />
          </View>

          {result && (
            <Card style={{ gap: 10 }}>
              <View style={{ flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', gap: 8 }}>
                <Txt v="numBig" style={{ flexShrink: 0 }}>{t('latte.score', { n: result.score })}</Txt>
                <Txt v="small" color="muted" style={{ flexShrink: 1, textAlign: 'right' }}>
                  {t('latte.best', { n: best[pattern] ?? 0 })}
                </Txt>
              </View>
              {newBest && (
                <Txt v="small" color="good" accessibilityLiveRegion="polite">
                  {t('latte.newBest')}
                </Txt>
              )}
              {result.good && <Txt v="body">{t(`latte.good.${result.good}` as Key)}</Txt>}
              {result.why.length ? (
                <>
                  <Txt v="label" color="muted">
                    {t(result.stars === 3 ? 'latte.why.polish' : 'latte.why.header')}
                  </Txt>
                  {result.why.map((w) => (
                    <View key={w.id} style={{ gap: 2 }}>
                      <Txt v="title">{t(`latte.why.${w.id}` as Key, { n: num(w.n) })}</Txt>
                      <Txt v="body" color="muted">
                        {t(`latte.fix.${w.id}` as Key)}
                      </Txt>
                    </View>
                  ))}
                </>
              ) : (
                <Txt v="body">{t('latte.great')}</Txt>
              )}
              <View style={{ flexDirection: 'row', gap: 12 }}>
                {[
                  { id: 'yours', milk: drawn },
                  { id: 'example', milk: LATTE_SHAPES[pattern] },
                ].map((x) => (
                  <View key={x.id} style={{ flex: 1, alignItems: 'center', gap: 4 }}>
                    <LatteCup size={Math.min((size - 60) / 2, 150)} milk={x.milk} />
                    <Txt v="small" color="muted">
                      {t(`latte.compare.${x.id}` as Key)}
                    </Txt>
                  </View>
                ))}
              </View>
              {SHOWN[pattern].map((k) => (
                <View key={k} style={{ gap: 4 }}>
                  <Txt v="small" color="muted">
                    {t(`latte.part.${k}` as Key)}
                  </Txt>
                  <Bar pct={result.parts[k]} />
                </View>
              ))}
            </Card>
          )}
        </>
      )}
    </Screen>
  );
}
