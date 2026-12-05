import React from 'react';
import { Modal, Pressable, ScrollView, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Button, Txt } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { useI18n, type Key } from '@/i18n';
import { RELEASES, shouldShowWhatsNew } from '@/lib/whatsNew';
import { useApp } from '@/store/useApp';
import { useTheme } from '@/theme/ThemeProvider';

/** Janela de novidades: abre uma vez depois da atualização, por cima de qualquer tela do app. */
export function WhatsNewModal() {
  const { c, r } = useTheme();
  const { t } = useI18n();
  const router = useRouter();
  const onboarded = useApp((s) => s.onboarded);
  const tutorialDone = useApp((s) => s.tutorialDone);
  const seenRelease = useApp((s) => s.seenRelease);
  const markSeen = useApp((s) => s.markReleaseSeen);
  if (!shouldShowWhatsNew({ onboarded, tutorialDone, seenRelease })) return null;
  const release = RELEASES[0];
  const close = () => markSeen();
  return (
    <Modal transparent animationType="fade" visible onRequestClose={close} statusBarTranslucent>
      <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
        <Pressable accessibilityLabel={t('news.close')} onPress={close} style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: '#000', opacity: 0.6 }} />
        <View style={{ backgroundColor: c.surface, borderRadius: r.lg, borderWidth: 1, borderColor: c.line, maxHeight: '90%', overflow: 'hidden' }}>
          <ScrollView contentContainerStyle={{ padding: 20, gap: 14 }}>
            <View style={{ gap: 4 }}>
              <Txt v="label" color="muted">
                {t('news.kicker')}
              </Txt>
              <Txt v="display">{t('news.title')}</Txt>
            </View>
            {release.items.map((k) => (
              <View key={k} style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}>
                <View style={{ paddingTop: 3 }}>
                  <Icon name="check" size={18} color={c.accent} />
                </View>
                <View style={{ flex: 1, gap: 2 }}>
                  <Txt v="body" style={{ fontWeight: '700' }}>
                    {t(`${k}.title` as Key)}
                  </Txt>
                  <Txt v="small" color="muted">
                    {t(`${k}.body` as Key)}
                  </Txt>
                </View>
              </View>
            ))}
            <View style={{ gap: 8, paddingTop: 4 }}>
              <Button
                label={t('news.seeLatte')}
                onPress={() => {
                  close();
                  router.navigate('/latte');
                }}
              />
              <Button label={t('news.close')} tone="quiet" onPress={close} />
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}
