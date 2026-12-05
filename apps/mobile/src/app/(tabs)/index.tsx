import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FlatList, Pressable, View, type LayoutChangeEvent } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Art } from '@/art/Art';
import { BrewerCarousel } from '@/components/BrewerCarousel';
import { CalibrateCard } from '@/components/CalibrateCard';
import { earnBonus } from '@/lib/earnings';
import { useTestTools } from '@/lib/admin';
import { CheckinCard } from '@/components/CheckinCard';
import { useSystemUsage } from '@/hooks/useSystemUsage';
import { summarizeUsage } from '@/lib/usage';
import { Icon } from '@/components/Icon';
import { Button, Card, Screen, Segmented, Txt } from '@/components/ui';
import { TopStatus } from '@/components/TopStatus';
import { Tutorial } from '@/components/Tutorial';
import { RestCard } from '@/components/RestCard';
import { PassiveNotice } from '@/components/PassiveNotice';
import { normalizePomo } from '@/lib/pomodoro';
import { sessionRoute } from '@/lib/sessionRoute';
import { getQuotes, quoteOfDay } from '@/data/quotes';
import { brewers, byId, itemText } from '@/data/catalog';
import { formatDateLong, useI18n } from '@/i18n';
import { useApp } from '@/store/useApp';
import { streak, todayStats } from '@/lib/stats';
import { offlineToday } from '@/lib/offline';
import { useNow } from '@/hooks/useNow';
import { minutesLabel } from '@/lib/format';
import { useTheme } from '@/theme/ThemeProvider';
import { fonts } from '@/theme/tokens';

export default function Inicio() {
  const router = useRouter();
  const tutorialDone = useApp((s) => s.tutorialDone);
  const { c } = useTheme();
  const { lang, t } = useI18n();
  const { coins, owned, brewerId, cupId, packId, sessions, active, settings } = useApp();
  const equip = useApp((s) => s.equip);
  const start = useApp((s) => s.start);

  useFocusEffect(
    useCallback(() => {
      useApp.getState().setHomeFocused(true);
      return () => useApp.getState().setHomeFocused(false);
    }, []),
  );

  // A frase do dia vem primeiro e as outras seguem no carrossel.
  const quotes = useMemo(() => {
    const first = quoteOfDay(lang);
    return [first, ...getQuotes(lang).filter((q) => q.id !== first.id).slice(0, 4)];
  }, [lang]);
  const [w, setW] = useState(0);
  const [page, setPage] = useState(0);
  // Todas as frases ganham a altura da mais alta, para o carrossel não deixar vazio embaixo.
  const [cardH, setCardH] = useState(150);
  const list = useRef<FlatList>(null);

  const today = todayStats(sessions);
  const usage = useSystemUsage(7);
  const creditPassive = useApp((s) => s.creditPassive);
  // Os dias de uso do sistema já terminados rendem moeda pelo tempo bloqueado; pagar de novo não faz nada (lib/passive.ts).
  useEffect(() => {
    if (usage.permitted && usage.days.length) creditPassive(usage.days);
  }, [usage.permitted, usage.days, creditPassive]);
  // Offline de hoje: os copos mais o tempo com a tela bloqueada, depois do sono (lib/offline.ts).
  const offlineLog = useApp((s) => s.offlineLog);
  const now = useNow(60_000);
  const offline = offlineToday(sessions, offlineLog, { sleepMin: settings.sleepMin, includeAuto: settings.autoOffline }, now);
  // No iPhone não há contagem de desbloqueios (ADR-0029).
  const unlocksToday = usage.permitted && usage.countsUnlocks ? summarizeUsage(usage.days).today?.unlocks : undefined;
  const days = streak(sessions);
  const brewer = byId(brewerId);
  const ownedBrewers = brewers().filter((b) => owned.includes(b.id));
  const testTools = useTestTools();
  const pomodoro = settings.focusMode === 'pomodoro';
  const pomo = normalizePomo(settings.pomodoro);
  const setSettings = useApp((s) => s.setSettings);
  const minutes = settings.quickBrew && testTools ? 1 : pomodoro ? pomo.focusMin : brewer?.brewMinutes ?? 45;

  const combo = earnBonus(brewerId, cupId, packId);
  // A bancada usa a largura da tela: xícara e pacote maiores nos lados, cafeteira no centro.
  const [stageW, setStageW] = useState(0);
  const side = Math.round(Math.min(116, Math.max(88, (stageW || 340) * 0.3)));
  const center = Math.round(Math.min(214, Math.max(168, (stageW || 340) - 2 * side + 44)));
  const brewerIds = ownedBrewers.map((b) => b.id);
  const brewerIndex = Math.max(0, brewerIds.indexOf(brewerId));
  // O parâmetro t muda a cada toque, para a Coleção reagir mesmo quando já está aberta na mesma aba.
  const openCollection = (tab: 'cup' | 'beans') => router.push({ pathname: '/guia', params: { section: 'colecao', tab, t: String(Date.now()) } });
  const goBrewer = (to: number) => {
    const id = brewerIds[to];
    if (!id) return;
    Haptics.selectionAsync().catch(() => {});
    equip(id);
  };

  const begin = () => {
    if (active) router.push(sessionRoute(active));
    else if (start()) router.push(sessionRoute(useApp.getState().active));
  };

  return (
    <Screen ads>
      {!tutorialDone && <Tutorial />}
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 8 }}>
        <TopStatus coins={coins} />
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Txt v="small" color="muted">
            {t('home.streak')} <Txt v="small" style={{ fontFamily: fonts.bodyBold }}>{days} {t('unit.day', { n: days })}</Txt>
          </Txt>
          <Pressable accessibilityRole="button" accessibilityLabel={t('home.helpA11y')} onPress={() => router.push('/ajuda')} hitSlop={8}>
            <Icon name="help" color={c.muted} />
          </Pressable>
          <Pressable accessibilityRole="button" accessibilityLabel={t('home.settingsA11y')} onPress={() => router.push('/ajustes')} hitSlop={10}>
            <Icon name="gear" color={c.muted} />
          </Pressable>
        </View>
      </View>

      <View onLayout={(e: LayoutChangeEvent) => setW(e.nativeEvent.layout.width)}>
        {w > 0 && (
          <FlatList
            ref={list}
            data={quotes}
            horizontal
            pagingEnabled
            style={{ flexGrow: 0 }}
            showsHorizontalScrollIndicator={false}
            keyExtractor={(q) => q.id}
            getItemLayout={(_, i) => ({ length: w, offset: w * i, index: i })}
            onMomentumScrollEnd={(e) => setPage(Math.round(e.nativeEvent.contentOffset.x / w))}
            renderItem={({ item, index }) => (
              <Pressable accessibilityRole="button" accessibilityLabel={t('home.readContext', { text: item.text })} onPress={() => router.push({ pathname: '/frase/[id]', params: { id: item.id } })} onLayout={(e) => {
                  // Lê a altura antes: dentro do atualizador o evento já foi liberado e nativeEvent vem nulo.
                  const h = Math.ceil(e.nativeEvent.layout.height);
                  setCardH((prev) => Math.max(prev, h));
                }} style={{ width: w }}>
                <Card inverse style={{ gap: 12, minHeight: cardH, justifyContent: 'space-between' }}>
                  <Txt v="label" color="bg" style={{ opacity: 0.7 }}>
                    {index === 0 ? t('home.quoteOfDay', { date: formatDateLong(lang, new Date()) }) : t('home.moreToday')}
                  </Txt>
                  <Txt v="quote" color="bg">
                    {item.text}
                  </Txt>
                  <Txt v="label" color="bg" style={{ opacity: 0.7 }}>
                    {item.author} · {item.source}
                  </Txt>
                </Card>
              </Pressable>
            )}
          />
        )}
        <View style={{ flexDirection: 'row', gap: 5, justifyContent: 'center', marginTop: 10 }}>
          {quotes.map((q, i) => (
            <View key={q.id} style={{ width: i === page ? 16 : 6, height: 6, borderRadius: 3, backgroundColor: i === page ? c.fg : c.line }} />
          ))}
        </View>
      </View>

      <View style={{ alignItems: 'center', paddingVertical: 4 }}>
        {/* Bancada: a xícara de um lado, a cafeteira no centro e o pacote de café do outro. Tocar leva à Coleção. */}
        <View onLayout={(e) => setStageW(e.nativeEvent.layout.width)} style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center', alignSelf: 'stretch' }}>
          <Pressable accessibilityRole="button" accessibilityLabel={t('home.cupA11y', { name: itemText(lang, cupId).name })} onPress={() => openCollection('cup')} hitSlop={8} style={{ width: side, marginRight: -14, marginBottom: -6 }}>
            <Art id={cupId} size={side} fill={1} />
          </Pressable>
          <BrewerCarousel ids={ownedBrewers.map((b) => b.id)} current={brewerId} size={center} onChange={equip} />
          <Pressable accessibilityRole="button" accessibilityLabel={t('home.packA11y', { name: itemText(lang, packId).name })} onPress={() => openCollection('beans')} hitSlop={8} style={{ width: side, marginLeft: -14, marginBottom: -6 }}>
            <Art id={packId} size={side} />
          </Pressable>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, alignSelf: 'stretch' }}>
          {brewerIds.length > 1 ? (
            <Pressable accessibilityRole="button" accessibilityLabel={t('home.brewerPrev')} onPress={() => goBrewer(brewerIndex - 1)} disabled={brewerIndex === 0} hitSlop={10} style={{ padding: 6, opacity: brewerIndex === 0 ? 0.25 : 1 }}>
              <Icon name="back" color={c.fg} />
            </Pressable>
          ) : null}
          <Txt v="small" color="muted" style={{ flexShrink: 1, textAlign: 'center' }}>
            {t('home.brewerInfo', { name: itemText(lang, brewerId).name, min: minutes })}
          </Txt>
          {brewerIds.length > 1 ? (
            <Pressable accessibilityRole="button" accessibilityLabel={t('home.brewerNext')} onPress={() => goBrewer(brewerIndex + 1)} disabled={brewerIndex === brewerIds.length - 1} hitSlop={10} style={{ padding: 6, opacity: brewerIndex === brewerIds.length - 1 ? 0.25 : 1, transform: [{ scaleX: -1 }] }}>
              <Icon name="back" color={c.fg} />
            </Pressable>
          ) : null}
        </View>
        {combo.total > 0 && (
          <Txt v="label" color="accent">
            {t('home.combo', { n: combo.total })}
          </Txt>
        )}
      </View>

      <Txt v="small" color="muted" style={{ textAlign: 'center' }}>
        {t('home.todayPrefix')} <Txt v="small" style={{ fontFamily: fonts.bodyBold }}>{minutesLabel(offline.totalMin)} {t('home.offlineSuffix')}</Txt> · {today.cups} {t('unit.cup', { n: today.cups })}{unlocksToday !== undefined ? ` · ${unlocksToday} ${t('unit.unlock', { n: unlocksToday })}` : ''}
      </Txt>


      <RestCard />
      <PassiveNotice />

      <View style={{ gap: 8 }}>
        {!active && (
          <Segmented<'coffee' | 'pomodoro'>
            value={settings.focusMode}
            onChange={(v) => setSettings({ focusMode: v })}
            options={[
              { value: 'coffee', label: t('mode.coffee') },
              { value: 'pomodoro', label: t('mode.pomodoro') },
            ]}
          />
        )}
        {/* O botão principal vem logo abaixo da escolha do modo: no Pomodoro, a explicação e o ajuste empurravam ele para trás da barra de abas. */}
        <Button label={active ? t('home.continueBrew') : pomodoro ? t('pomo.next') : t('home.start')} onPress={begin} />
        {settings.autoStart && !active && (
          <Txt v="small" color="muted" style={{ textAlign: 'center' }}>
            {t('home.flipHint')}
          </Txt>
        )}
        {pomodoro && !active && (
          <Txt v="small" color="muted" style={{ textAlign: 'center' }}>
            {t('mode.pomodoroHint', { focus: pomo.focusMin, rest: pomo.breakMin, long: pomo.longBreakMin, n: pomo.cycle })}
          </Txt>
        )}
        {pomodoro && !active && <Button label={t('pomo.adjust')} tone="quiet" onPress={() => router.push('/ajustes')} style={{ alignSelf: 'center', paddingVertical: 8, paddingHorizontal: 16 }} />}
      </View>

      <CheckinCard />

      <CalibrateCard />
    </Screen>
  );
}
