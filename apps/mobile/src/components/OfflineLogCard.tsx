import React from 'react';
import { View } from 'react-native';
import { Bar, Card, Txt } from '@/components/ui';
import { useNow } from '@/hooks/useNow';
import { useSystemUsage } from '@/hooks/useSystemUsage';
import { formatDateShort, useI18n } from '@/i18n';
import { minutesLabel } from '@/lib/format';
import { offlineDays, weekOffline } from '@/lib/offline';
import { useApp } from '@/store/useApp';
import { fonts } from '@/theme/tokens';

/** O registro do tempo offline, dia a dia: o que veio dos copos e o que o app contou sozinho com o celular guardado. */
export function OfflineLogCard() {
  const { lang, t } = useI18n();
  const usage = useSystemUsage(7);
  const sessions = useApp((s) => s.sessions);
  const log = useApp((s) => s.offlineLog);
  const settings = useApp((s) => s.settings);
  const now = useNow(60_000);
  if (!usage.available) return null;

  const options = { sleepMin: settings.sleepMin, includeAuto: settings.autoOffline };
  const days = offlineDays(sessions, log, options, 7, now).reverse();
  const week = weekOffline(sessions, log, options, now);
  const top = Math.max(60, ...days.map((d) => d.totalMin));

  return (
    <Card style={{ gap: 12 }}>
      <Txt v="title">{t('offline.logTitle')}</Txt>
      <Txt v="small" color="muted">
        {!usage.permitted ? t('offline.logNeed') : settings.autoOffline ? t('offline.logHint') : t('offline.logOff')}
      </Txt>
      {days.map((d, i) => (
        <View key={d.key} style={{ gap: 4 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}>
            <Txt v="small" style={{ fontFamily: fonts.bodyBold }}>
              {i === 0 ? t('offline.today') : formatDateShort(lang, d.dayStart)}
            </Txt>
            <Txt v="small" style={{ fontFamily: fonts.bodyBold }}>
              {minutesLabel(d.totalMin)}
            </Txt>
          </View>
          <Bar pct={d.totalMin / top} height={8} />
          <Txt v="small" color="muted" style={{ fontSize: 12 }}>
            {d.read ? t('offline.split', { auto: minutesLabel(d.autoMin), cups: minutesLabel(d.cupMin) }) : t('offline.cupsOnly', { cups: minutesLabel(d.cupMin) })}
          </Txt>
        </View>
      ))}
      <Txt v="small" color="accent">
        {t('offline.week', { total: minutesLabel(week.offlineMinutes) })}
      </Txt>
    </Card>
  );
}
