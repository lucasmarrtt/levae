import { router } from 'expo-router';

import { View, TextInput } from 'react-native';

import { FadeUp, PulseRing } from '@/components/motion';
import { Segmented } from '@/components/ui/controls';
import { Icon } from '@/components/ui/icon';
import { BottomBar, Screen, ScreenHeader } from '@/components/ui/layout';
import { Eyebrow, T } from '@/components/ui/text';
import { useKeyboardShown } from '@/hooks/useKeyboardShown';
import { useApp } from '@/store/app';
import { useTheme } from '@/theme/ThemeProvider';

export default function Index() {
  const { c } = useTheme();
  const theme = useApp((s) => s.theme);
  const setTheme = useApp((s) => s.setTheme);

  const keyboard = useKeyboardShown();

  return (
    <Screen
        keyboard
        header={<ScreenHeader title="Playground" onBackPressed={() => router.canGoBack()
        && router.back()} />}
        footer={
        <BottomBar style={keyboard ? { paddingBottom: 12 } : null}>
        <TextInput
        placeholder="Tap here to raise the keyboard"
        placeholderTextColor={c.text3}
        className="h-12 rounded-2xl bg-surface-2 px-4 font-b5 text-text-1"
        />
        </BottomBar>
        }
    >
      <Eyebrow>The design system</Eyebrow>

      <T w="d8" s={44} ls={-0.03}>
        Levaê
      </T>

      <T className="text-text-3">
        Built from an empty folder.
      </T>

      <FadeUp
        delay={240}
        dy={28}
        style={{
          flexDirection: 'row',
          gap: 8,
        }}
      >
        <View className="h-12 w-12 items-center justify-center rounded-2xl bg-accent">
          <PulseRing
            style={{
              width: 48,
              height: 48,
              borderRadius: 16,
              backgroundColor: c.accent,
            }}
          />

          <Icon
            name="directions_car"
            fill
            className="text-accent-ink"
          />
        </View>

        <View className="h-12 w-12 items-center justify-center rounded-2xl bg-surface-3">
          <Icon name="restaurant" />
        </View>

        <View className="h-12 w-12 items-center justify-center rounded-2xl bg-inv">
          <Icon
            name="package_2"
            className="text-inv-ink"
          />
        </View>
      </FadeUp>

      <Segmented
        options={[
          { k: 'light', l: 'Light', icon: 'light_mode' },
          { k: 'dark', l: 'Dark', icon: 'dark_mode' },
          { k: 'auto', l: 'Auto', icon: 'contrast' },
        ]}
        value={theme ?? 'auto'}
        onChange={(k) => setTheme(k === 'auto' ? null : k)}
        style={{ alignSelf: 'stretch' }}
      />
    </Screen>
  );
}