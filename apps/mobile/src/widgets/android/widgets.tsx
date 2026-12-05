// O React Compiler põe hooks nos componentes, e o react-native-android-widget só desenha funções puras: sem isso o widget fica em branco.
'use no memo';

import React from 'react';
import { FlexWidget, SvgWidget, TextWidget } from 'react-native-android-widget';
import { beansSvg, coinSvg, cupSvg, dotsSvg, flameSvg, logoSvg, ringSvg, weekSvg, WIDGET_COLORS as C } from '@/lib/widgetArt';
import type { WidgetData } from '@/lib/widgetData';

// As cores são fixas: o widget roda fora do app e não tem acesso ao tema.
type P = { data: WidgetData; width?: number; height?: number };

/** Medidas do widget em dp. Sem elas (primeiro desenho), vale um 3×2. */
const sizeOf = ({ width, height }: P) => ({ w: width && width > 0 ? width : 220, h: height && height > 0 ? height : 120 });

/** Horário local no formato 14:35, sem depender do Intl. */
const clock = (ms: number) => {
  const d = new Date(ms);
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
};

function Shell({ label, children }: { label?: string; children: React.ReactNode }) {
  return (
    <FlexWidget
      clickAction="OPEN_APP"
      style={{
        height: 'match_parent',
        width: 'match_parent',
        backgroundGradient: { from: C.top, to: C.bottom, orientation: 'TL_BR' },
        borderRadius: 26,
        borderWidth: 1,
        borderColor: C.track,
        padding: 14,
        flexDirection: 'column',
      }}
    >
      <FlexWidget style={{ flexDirection: 'row', width: 'match_parent', alignItems: 'center' }}>
        <SvgWidget svg={logoSvg()} style={{ width: 16, height: 16 }} />
        <TextWidget text="Flip & Brew" maxLines={1} style={{ fontSize: 12, color: C.accent, fontFamily: 'serif', fontWeight: 'bold', marginLeft: 6 }} />
        <FlexWidget style={{ flex: 1, flexDirection: 'row', justifyContent: 'flex-end', marginLeft: 6 }}>
          {label ? <TextWidget text={label} maxLines={1} truncate="END" style={{ fontSize: 10, color: C.muted }} /> : null}
        </FlexWidget>
      </FlexWidget>
      <FlexWidget style={{ flex: 1, width: 'match_parent', flexDirection: 'column', justifyContent: 'center', paddingTop: 6 }}>{children}</FlexWidget>
    </FlexWidget>
  );
}

/** Mostra a causa quando o widget não consegue montar a tela normal, em vez de ficar em branco. */
export function WidgetError({ message }: { message: string }) {
  return (
    <Shell>
      <TextWidget text={message.slice(0, 160)} maxLines={5} style={{ fontSize: 11, color: C.fg }} />
    </Shell>
  );
}

/** Só a frase do dia. */
export function QuoteWidget(props: P) {
  const { data } = props;
  const { w, h } = sizeOf(props);
  const long = data.quote.text.length > 90;
  const size = w >= 300 && h >= 160 ? (long ? 18 : 22) : long ? 13 : 16;
  const lines = Math.max(2, Math.floor((h - 74) / (size * 1.35)));
  return (
    <Shell label={data.labels.quote}>
      <TextWidget text={data.quote.text} maxLines={lines} truncate="END" style={{ fontSize: size, color: C.fg, fontFamily: 'serif' }} />
      <FlexWidget style={{ flexDirection: 'row', alignItems: 'center', width: 'match_parent', marginTop: 8 }}>
        <FlexWidget style={{ width: 16, height: 3, borderRadius: 2, backgroundColor: C.accent }} />
        <FlexWidget style={{ flex: 1, marginLeft: 6 }}>
          <TextWidget text={data.quote.author} maxLines={1} truncate="END" style={{ fontSize: 11, color: C.muted }} />
        </FlexWidget>
      </FlexWidget>
    </Shell>
  );
}

/** O copo: enchendo quando há um em andamento; parado, mostra o tempo offline de hoje. */
export function BrewWidget(props: P) {
  const { data } = props;
  const { h } = sizeOf(props);
  const b = data.brew;
  const art = Math.max(52, Math.min(110, h - 56));
  const level = b.active ? b.percent : data.today.percent;
  return (
    <Shell label={b.active ? data.labels.brew : data.labels.offlineToday}>
      <FlexWidget style={{ flexDirection: 'row', alignItems: 'center', width: 'match_parent' }}>
        <SvgWidget svg={cupSvg(level, b.active)} style={{ width: art, height: art }} />
        <FlexWidget style={{ flex: 1, flexDirection: 'column', marginLeft: 12 }}>
          <TextWidget text={b.active ? `${b.percent}%` : data.offline.todayText} maxLines={1} style={{ fontSize: 28, color: C.fg, fontFamily: 'serif', fontWeight: 'bold' }} />
          <TextWidget text={b.active ? `${b.name} · ${b.remainingMin} ${data.labels.remaining}` : data.labels.idle} maxLines={1} truncate="END" style={{ fontSize: 12, color: C.muted }} />
          <TextWidget text={b.active ? `${data.labels.endsAt} ${clock(b.startedAt + b.targetMs)}` : data.labels.idleHint} maxLines={2} truncate="END" style={{ fontSize: 12, color: C.accent, marginTop: 2 }} />
        </FlexWidget>
      </FlexWidget>
    </Shell>
  );
}

/** Sequência de dias, moedas e os últimos 7 dias. */
export function StreakWidget(props: P) {
  const { data } = props;
  const { w, h } = sizeOf(props);
  return (
    <Shell label={data.labels.streak}>
      <FlexWidget style={{ flexDirection: 'row', alignItems: 'center', width: 'match_parent' }}>
        <SvgWidget svg={flameSvg(data.streak > 0)} style={{ width: 40, height: 40 }} />
        <FlexWidget style={{ flex: 1, flexDirection: 'column', marginLeft: 8 }}>
          <TextWidget text={String(data.streak)} maxLines={1} style={{ fontSize: 26, color: C.fg, fontFamily: 'serif', fontWeight: 'bold' }} />
          <TextWidget text={data.labels.days} maxLines={1} style={{ fontSize: 11, color: C.muted }} />
        </FlexWidget>
        <FlexWidget style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: C.panel, borderRadius: 14, paddingHorizontal: 10, paddingVertical: 6 }}>
          <SvgWidget svg={coinSvg()} style={{ width: 16, height: 16 }} />
          <TextWidget text={String(data.coins)} maxLines={1} style={{ fontSize: 15, color: C.accent, fontWeight: 'bold', marginLeft: 6 }} />
        </FlexWidget>
      </FlexWidget>
      {h >= 130 ? <SvgWidget svg={dotsSvg(data.offline.days, w - 30)} style={{ width: w - 30, height: 32, marginTop: 8 }} /> : null}
    </Shell>
  );
}

/** A meta de hoje em um anel; quando há altura, os últimos 7 dias de tempo offline. */
export function GoalWidget(props: P) {
  const { data } = props;
  const { w, h } = sizeOf(props);
  const t = data.today;
  const showWeek = h >= 180;
  const ring = Math.max(50, Math.min(92, showWeek ? h - 132 : h - 54));
  return (
    <Shell label={data.labels.goal}>
      <FlexWidget style={{ flexDirection: 'row', alignItems: 'center', width: 'match_parent' }}>
        <SvgWidget svg={ringSvg(t.percent)} style={{ width: ring, height: ring }} />
        <FlexWidget style={{ flex: 1, flexDirection: 'column', marginLeft: 12 }}>
          <TextWidget text={`${t.minutes} / ${t.goal} ${data.labels.minutes}`} maxLines={1} truncate="END" style={{ fontSize: 17, color: C.fg, fontFamily: 'serif', fontWeight: 'bold' }} />
          <TextWidget text={data.labels.offlineToday} maxLines={1} truncate="END" style={{ fontSize: 11, color: C.muted, marginTop: 2 }} />
          <TextWidget text={data.offline.todayText} maxLines={1} style={{ fontSize: 15, color: C.accent, fontWeight: 'bold' }} />
        </FlexWidget>
      </FlexWidget>
      {showWeek ? (
        <FlexWidget style={{ flexDirection: 'column', width: 'match_parent', marginTop: 10 }}>
          <TextWidget text={`${data.labels.last7} · ${data.offline.weekText}`} maxLines={1} style={{ fontSize: 10, color: C.muted }} />
          <SvgWidget svg={weekSvg(data.offline.days, w - 30, 56)} style={{ width: w - 30, height: 56, marginTop: 4 }} />
        </FlexWidget>
      ) : null}
    </Shell>
  );
}

/** As missões do dia: um grão de café para cada uma. */
export function MissionsWidget(props: P) {
  const { data } = props;
  const { w } = sizeOf(props);
  const m = data.missions;
  const beans = Math.max(70, Math.min(132, w - 36));
  return (
    <Shell>
      <FlexWidget style={{ flexDirection: 'column', alignItems: 'center', width: 'match_parent' }}>
        <SvgWidget svg={beansSvg(m.done, m.total)} style={{ width: beans, height: Math.round((beans * 48) / (Math.max(1, m.total) * 40)) }} />
        <TextWidget text={`${m.done} / ${m.total}`} maxLines={1} style={{ fontSize: 20, color: C.fg, fontFamily: 'serif', fontWeight: 'bold', marginTop: 4 }} />
        <TextWidget text={data.labels.missions} maxLines={1} truncate="END" style={{ fontSize: 11, color: C.muted }} />
      </FlexWidget>
    </Shell>
  );
}

export const WIDGETS = {
  FlipQuote: QuoteWidget,
  FlipBrew: BrewWidget,
  FlipStreak: StreakWidget,
  FlipGoal: GoalWidget,
  FlipMissions: MissionsWidget,
} as const;

export type WidgetName = keyof typeof WIDGETS;
