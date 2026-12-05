import React, { useState } from 'react';
import { Platform } from 'react-native';
import { Card, SwitchRow, Txt } from '@/components/ui';
import { useSystemUsage } from '@/hooks/useSystemUsage';
import { useI18n } from '@/i18n';
import { cloudAvailable } from '@/lib/cloud';
import { ensureNotificationPermission } from '@/lib/notifications';
import { useApp } from '@/store/useApp';

type Notice = 'notifyReport' | 'notifyUnlocks' | 'notifyCommunity' | 'cupNotification';

/** O tempo offline automático e os avisos que dependem dele (ADR-0033). */
export function OfflineSettings() {
  const { t } = useI18n();
  const usage = useSystemUsage(1);
  const settings = useApp((s) => s.settings);
  const set = useApp((s) => s.setSettings);
  const [denied, setDenied] = useState(false);

  const toggle = async (key: Notice, v: boolean) => {
    setDenied(false);
    if (v && !(await ensureNotificationPermission())) return setDenied(true);
    set({ [key]: v });
  };

  return (
    <>
      {usage.available && (
        <Card style={{ gap: 14 }}>
          <Txt v="title">{t('offline.title')}</Txt>
          <SwitchRow title={t('offline.auto')} hint={t(usage.permitted ? 'offline.autoHint' : 'offline.logNeed')} value={settings.autoOffline} onChange={(v) => set({ autoOffline: v })} />
          {cloudAvailable() && settings.autoOffline && <SwitchRow title={t('offline.rank')} hint={t('offline.rankHint')} value={settings.rankAuto} onChange={(v) => set({ rankAuto: v })} />}
        </Card>
      )}
      {Platform.OS !== 'web' && (
        <Card style={{ gap: 14 }}>
          <Txt v="title">{t('alerts.title')}</Txt>
          <SwitchRow title={t('alerts.report')} hint={t('alerts.reportHint')} value={settings.notifyReport} onChange={(v) => void toggle('notifyReport', v)} />
          {usage.available && usage.countsUnlocks && <SwitchRow title={t('alerts.unlocks')} hint={t('alerts.unlocksHint')} value={settings.notifyUnlocks} onChange={(v) => void toggle('notifyUnlocks', v)} />}
          {Platform.OS === 'android' && <SwitchRow title={t('alerts.cup')} hint={t('alerts.cupHint')} value={settings.cupNotification} onChange={(v) => void toggle('cupNotification', v)} />}
          {cloudAvailable() && <SwitchRow title={t('alerts.community')} hint={t('alerts.communityHint')} value={settings.notifyCommunity} onChange={(v) => void toggle('notifyCommunity', v)} />}
          <Txt v="small" color="muted">
            {t(Platform.OS === 'ios' ? 'alerts.delay.ios' : 'alerts.delay')}
          </Txt>
          {denied && (
            <Txt v="small" color="bad" accessibilityLiveRegion="polite">
              {t('set.notifyDenied')}
            </Txt>
          )}
        </Card>
      )}
    </>
  );
}
