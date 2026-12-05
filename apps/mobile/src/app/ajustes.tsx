import React, { useState } from 'react';
import { Switch, View } from 'react-native';
import Constants from 'expo-constants';
import { useRouter } from 'expo-router';
import { Button, Card, Screen, Segmented, Txt } from '@/components/ui';
import { useApp } from '@/store/useApp';
import { useCalibrate } from '@/engine/useCalibrate';
import { ensureNotificationPermission } from '@/lib/notifications';
import { cloudAvailable } from '@/lib/cloud';
import { useTestTools } from '@/lib/admin';
import { GoalPicker } from '@/components/GoalPicker';
import { PassiveSettings } from '@/components/PassiveSettings';
import { useAuth } from '@/store/useAuth';
import { usePro } from '@/store/usePro';
import { SUBSCRIPTIONS_ENABLED } from '@/lib/proRules';
import { RemoveAdsCard } from '@/components/RemoveAdsCard';
import { adsEnabled } from '@/lib/ads';
import { presentCustomerCenter, presentPaywall, purchasesConfigured } from '@/lib/purchases';
import type { Language, ThemeMode } from '@/store/types';
import { LANGS, dictionaries, useI18n } from '@/i18n';
import { useTheme } from '@/theme/ThemeProvider';
import { DEFAULT_POMO, normalizePomo, POMO_LIMITS } from '@/lib/pomodoro';
import { normalizeHour, REMINDER_HOURS } from '@/lib/reminders';

const POMO_FIELDS = [
  { key: 'focusMin', label: 'pomo.focus' },
  { key: 'breakMin', label: 'pomo.break' },
  { key: 'longBreakMin', label: 'pomo.longBreak' },
  { key: 'cycle', label: 'pomo.cycleLabel' },
] as const;


function Row({ title, hint, value, onChange }: { title: string; hint: string; value: boolean; onChange: (v: boolean) => void }) {
  const { c } = useTheme();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
      <View style={{ flex: 1, gap: 2 }}>
        <Txt v="title" style={{ fontSize: 15 }}>
          {title}
        </Txt>
        <Txt v="small" color="muted">
          {hint}
        </Txt>
      </View>
      <Switch value={value} onValueChange={onChange} trackColor={{ true: c.accent, false: c.line }} thumbColor={c.surface} accessibilityLabel={title} />
    </View>
  );
}

function HourRow({ kind, hour, onChange }: { kind: 'morning' | 'checkin'; hour: number; onChange: (h: number) => void }) {
  const { t } = useI18n();
  const { min, max } = REMINDER_HOURS[kind];
  const h = normalizeHour(kind, hour);
  const btn = { paddingVertical: 8, paddingHorizontal: 16, minWidth: 48 };
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
      <Txt v="body" style={{ flex: 1 }}>
        {t('daily.at')}
      </Txt>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <Button label="−" tone="quiet" disabled={h <= min} accessibilityLabel={t('daily.earlier')} onPress={() => onChange(h - 1)} style={btn} />
        <Txt v="num" style={{ minWidth: 64, textAlign: 'center', fontSize: 18 }}>
          {`${String(h).padStart(2, '0')}:00`}
        </Txt>
        <Button label="+" tone="quiet" disabled={h >= max} accessibilityLabel={t('daily.later')} onPress={() => onChange(h + 1)} style={btn} />
      </View>
    </View>
  );
}

export default function Ajustes() {
  const router = useRouter();
  const { t } = useI18n();
  const { settings } = useApp();
  const set = useApp((s) => s.setSettings);
  const addCoins = useApp((s) => s.addCoins);
  const loadDemo = useApp((s) => s.loadDemo);
  const loadTestUser = useApp((s) => s.loadTestUser);
  const resetAll = useApp((s) => s.resetAll);
  const { run: calibrate, busy: calibrating, message: cal, available } = useCalibrate();
  const [confirmReset, setConfirmReset] = useState(false);
  const [notifyMsg, setNotifyMsg] = useState<string | null>(null);
  const showDev = useTestTools();
  const pomo = normalizePomo(settings.pomodoro);
  const setOnboarded = useApp((s) => s.setOnboarded);
  const setTutorialDone = useApp((s) => s.setTutorialDone);
  const authUser = useAuth((s) => s.user);
  const pro = usePro();
  const [proMsg, setProMsg] = useState<string | null>(null);

  const toggleDaily = async (key: 'dailyMorning' | 'dailyCheckin', v: boolean) => {
    setNotifyMsg(null);
    if (v && !(await ensureNotificationPermission())) {
      setNotifyMsg(t('set.notifyDenied'));
      return;
    }
    set({ [key]: v });
  };

  const toggleNotify = async (v: boolean) => {
    setNotifyMsg(null);
    if (v && !(await ensureNotificationPermission())) {
      setNotifyMsg(t('set.notifyDenied'));
      return;
    }
    set({ notifyOnDone: v });
  };

  return (
    <Screen edges={['top', 'bottom']}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 8 }}>
        <Txt v="display">{t('set.title')}</Txt>
        <Button label={t('common.close')} tone="quiet" onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} style={{ paddingVertical: 8, paddingHorizontal: 16 }} />
      </View>

      <GoalPicker />

      <Card style={{ gap: 12 }}>
        <Txt v="title">{t('set.look')}</Txt>
        <Segmented<ThemeMode>
          value={settings.themeMode}
          onChange={(v) => set({ themeMode: v })}
          options={[
            { value: 'system', label: t('theme.system') },
            { value: 'light', label: t('theme.light') },
            { value: 'dark', label: t('theme.dark') },
          ]}
        />
      </Card>

      <Card style={{ gap: 12 }}>
        <Txt v="title">{t('set.language')}</Txt>
        <Segmented<Language>
          value={settings.language}
          onChange={(v) => set({ language: v })}
          options={LANGS.map((l) => ({ value: l, label: dictionaries[l]['lang.name'] }))}
        />
      </Card>

      <Card style={{ gap: 14 }}>
        <Row title={t('set.autoTitle')} hint={t('set.autoHint')} value={settings.autoStart} onChange={(v) => set({ autoStart: v })} />
        <View style={{ gap: 8 }}>
          <Txt v="small" color="muted">
            {t('set.calibrateHelp')}
          </Txt>
          <Button label={calibrating ? t('calib.busy') : t('set.calibrate')} tone="quiet" disabled={calibrating || !available} onPress={calibrate} />
          {!available && (
            <Txt v="small" color="muted">
              {t('set.noSensor')}
            </Txt>
          )}
          {cal && (
            <Txt v="small" color="accent" accessibilityLiveRegion="polite">
              {cal}
            </Txt>
          )}
        </View>
      </Card>

      <Card style={{ gap: 12 }}>
        <Txt v="title">{t('pomo.settingsTitle')}</Txt>
        <Txt v="small" color="muted">
          {t('pomo.settingsHint')}
        </Txt>
        {POMO_FIELDS.map(({ key, label }) => {
          const { min, max, step } = POMO_LIMITS[key];
          const value = pomo[key];
          const change = (delta: number) => set({ pomodoro: { ...pomo, [key]: Math.min(max, Math.max(min, value + delta)) } });
          const text = key === 'cycle' ? String(value) : t('pomo.minutes', { n: value });
          return (
            <View key={key} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
              <Txt v="body" style={{ flex: 1 }}>
                {t(label)}
              </Txt>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Button label="−" tone="quiet" disabled={value <= min} accessibilityLabel={t('pomo.less', { label: t(label) })} onPress={() => change(-step)} style={{ paddingVertical: 8, paddingHorizontal: 16, minWidth: 48 }} />
                <Txt v="num" style={{ minWidth: 64, textAlign: 'center', fontSize: 18 }}>
                  {text}
                </Txt>
                <Button label="+" tone="quiet" disabled={value >= max} accessibilityLabel={t('pomo.more', { label: t(label) })} onPress={() => change(step)} style={{ paddingVertical: 8, paddingHorizontal: 16, minWidth: 48 }} />
              </View>
            </View>
          );
        })}
        <Button label={t('pomo.reset')} tone="quiet" onPress={() => set({ pomodoro: DEFAULT_POMO })} style={{ alignSelf: 'flex-start', paddingVertical: 8, paddingHorizontal: 16 }} />
      </Card>

      <Card style={{ gap: 12 }}>
        <Txt v="title">{t('daily.title')}</Txt>
        <Txt v="small" color="muted">
          {t('daily.hint')}
        </Txt>
        <Row title={t('daily.morning')} hint={t('daily.morningHint')} value={settings.dailyMorning} onChange={(v) => void toggleDaily('dailyMorning', v)} />
        {settings.dailyMorning && <HourRow kind="morning" hour={settings.morningHour} onChange={(h) => set({ morningHour: h })} />}
        <Row title={t('daily.checkin')} hint={t('daily.checkinHint')} value={settings.dailyCheckin} onChange={(v) => void toggleDaily('dailyCheckin', v)} />
        {settings.dailyCheckin && <HourRow kind="checkin" hour={settings.checkinHour} onChange={(h) => set({ checkinHour: h })} />}
        {notifyMsg && (
          <Txt v="small" color="bad" accessibilityLiveRegion="polite">
            {notifyMsg}
          </Txt>
        )}
      </Card>

      <PassiveSettings />

      <Card style={{ gap: 10 }}>
        <Row title={t('set.dim')} hint={t('set.dimHint')} value={settings.dimDuringBrew} onChange={(v) => set({ dimDuringBrew: v })} />
        <Row title={t('set.notify')} hint={t('set.notifyHint')} value={settings.notifyOnDone} onChange={toggleNotify} />
        {notifyMsg && (
          <Txt v="small" color="bad" accessibilityLiveRegion="polite">
            {notifyMsg}
          </Txt>
        )}
      </Card>

      {showDev && (
      <Card style={{ gap: 14 }}>
        <Txt v="title">{t('set.testTools')}</Txt>
        <Row title={t('set.quick')} hint={t('set.quickHint')} value={settings.quickBrew} onChange={(v) => set({ quickBrew: v })} />
        <Button label={t('set.demo')} tone="quiet" onPress={loadDemo} />
        <Button label={t('set.testUser')} tone="quiet" onPress={loadTestUser} />
        <Button label={t('set.plus500')} tone="quiet" onPress={() => addCoins(500)} />
        <Button label={t('set.plus10k')} tone="quiet" onPress={() => addCoins(10_000)} />
        {confirmReset ? (
          <View style={{ gap: 8 }}>
            <Txt v="small" color="bad">
              {t('set.resetWarn')}
            </Txt>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <Button label={t('set.resetDo')} tone="dark" style={{ flex: 1 }} onPress={() => { resetAll(); setConfirmReset(false); }} />
              <Button label={t('guide.cancel')} tone="quiet" style={{ flex: 1 }} onPress={() => setConfirmReset(false)} />
            </View>
          </View>
        ) : (
          <Button label={t('set.reset')} tone="quiet" onPress={() => setConfirmReset(true)} />
        )}
      </Card>
      )}

      {/* Assinatura Pro desligada por enquanto (ADR-0030): ligue SUBSCRIPTIONS_ENABLED em lib/proRules.ts quando os produtos estiverem aprovados. */}
      {purchasesConfigured && SUBSCRIPTIONS_ENABLED && (
        <Card style={{ gap: 10 }}>
          <Txt v="title">{t('pro.title')}</Txt>
          <Txt v="small" color="muted">
            {pro.active ? t('pro.on') : t('pro.off')}
          </Txt>
          {pro.active && (
            <Txt v="small" color="muted">
              {pro.expiresAt ? t('pro.until', { date: new Date(pro.expiresAt).toLocaleDateString() }) : t('pro.lifetime')}
            </Txt>
          )}
          {pro.active ? (
            <Button label={t('pro.manage')} tone="quiet" onPress={() => void presentCustomerCenter().then(() => pro.refresh())} />
          ) : (
            <Button label={t('pro.see')} onPress={() => void presentPaywall().then(() => pro.refresh())} />
          )}
          <Button
            label={t('pro.restore')}
            tone="quiet"
            onPress={() => void pro.restore().then(() => setProMsg(t('pro.restored')))}
          />
          {proMsg && (
            <Txt v="small" color="muted">
              {proMsg}
            </Txt>
          )}
        </Card>
      )}

      {purchasesConfigured && !SUBSCRIPTIONS_ENABLED && (
        <Card style={{ gap: 10 }}>
          <Txt v="title">{t('pro.restoreTitle')}</Txt>
          <Txt v="small" color="muted">
            {t('pro.restoreBody')}
          </Txt>
          <Button label={t('pro.restore')} tone="quiet" onPress={() => void pro.restore().then(() => setProMsg(t('pro.restored')))} />
          {proMsg && (
            <Txt v="small" color="muted">
              {proMsg}
            </Txt>
          )}
        </Card>
      )}

      {purchasesConfigured && adsEnabled && <RemoveAdsCard />}

      {cloudAvailable() && (
        <Card style={{ gap: 10 }}>
          <Txt v="title">{t('account.cardTitle')}</Txt>
          <Txt v="small" color="muted">
            {authUser ? t('account.cardIn', { email: authUser.email ?? '' }) : t('account.cardOut')}
          </Txt>
          <Button label={t('account.open')} tone="quiet" onPress={() => router.push('/conta')} />
          {authUser && <Button label={t('delete.start')} tone="quiet" onPress={() => router.push({ pathname: '/conta', params: { excluir: '1' } })} />}
        </Card>
      )}

      <Card style={{ gap: 10 }}>
        <Button label={t('creator.open')} tone="quiet" onPress={() => router.push('/criador')} />
        <Button label={t('set.intro')} tone="quiet" onPress={() => setOnboarded(false)} />
        <Button label={t('set.tutorial')} tone="quiet" onPress={() => { setTutorialDone(false); router.dismissTo('/'); }} />
        <Button label={t('set.privacy')} tone="quiet" onPress={() => router.push('/privacidade')} />
      </Card>

      <Txt v="small" color="muted">
        {t('set.footer')}
      </Txt>
      <Txt v="label" color="muted">
        {t('set.version', { v: Constants.expoConfig?.version ?? '1.0.0' })}
        {showDev ? ` · ${t('set.devOn')}` : ''}
      </Txt>
    </Screen>
  );
}
