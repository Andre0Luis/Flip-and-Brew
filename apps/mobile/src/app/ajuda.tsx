import React, { useState } from 'react';
import { Platform, Pressable, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Button, Card, Screen, Txt } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { CONTENT } from '@/data/content';
import { useI18n } from '@/i18n';
import { useApp } from '@/store/useApp';
import { useTheme } from '@/theme/ThemeProvider';

/** Ajuda: como cada parte do app funciona, e dicas. Um assunto aberto por vez. */
export default function Ajuda() {
  const router = useRouter();
  const { c } = useTheme();
  const { lang, t } = useI18n();
  const setTutorialDone = useApp((s) => s.setTutorialDone);
  const [open, setOpen] = useState<string | null>(null);
  const close = () => (router.canGoBack() ? router.back() : router.replace('/'));

  return (
    <Screen edges={['top', 'bottom']}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 8 }}>
        <Txt v="display">{t('help.title')}</Txt>
        <Button label={t('common.close')} tone="quiet" onPress={close} style={{ paddingVertical: 8, paddingHorizontal: 16 }} />
      </View>
      <Txt v="body" color="muted">
        {t('help.intro')}
      </Txt>

      {CONTENT[lang].help.map((topic) => {
        const on = open === topic.id;
        return (
          <Card key={topic.id} style={{ gap: 10 }}>
            <Pressable accessibilityRole="button" accessibilityState={{ expanded: on }} onPress={() => setOpen(on ? null : topic.id)} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <Txt v="title" style={{ flex: 1 }}>
                {topic.title}
              </Txt>
              <View style={{ transform: [{ rotate: on ? '-90deg' : '90deg' }] }}>
                <Icon name="chevron" size={18} color={c.muted} />
              </View>
            </Pressable>
            {on &&
              [...topic.body, ...((Platform.OS === 'ios' ? topic.ios : topic.android) ?? [])].map((line) => (
                <View key={line} style={{ flexDirection: 'row', gap: 10 }}>
                  <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: c.accent, marginTop: 8 }} />
                  <Txt v="body" color="muted" style={{ flex: 1 }}>
                    {line}
                  </Txt>
                </View>
              ))}
          </Card>
        );
      })}

      <Button
        label={t('help.tutorial')}
        tone="quiet"
        onPress={() => {
          setTutorialDone(false);
          router.dismissTo('/');
        }}
      />
    </Screen>
  );
}
