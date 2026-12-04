import { Pressable, View } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { Eyebrow, T } from '@/components/ui/text';
import { useApp } from '@/store/app';
import { useTheme } from '@/theme/ThemeProvider';

export default function Index() {
  const { dark } = useTheme();
  const setTheme = useApp((s) => s.setTheme);

  return (
    <View className="flex-1 items-center justify-center gap-4 bg-bg px-6">
      <Eyebrow>The design system</Eyebrow>

      <T w="d8" s={44} ls={-0.03}>
        Levaê
      </T>

      <T className="text-text-3">Built from an empty folder.</T>

      <View className="flex-row gap-2">
        <View className="h-12 w-12 items-center justify-center rounded-2xl bg-accent">
          <Icon name="directions_car" fill className="text-accent-ink" />
        </View>

        <View className="h-12 w-12 items-center justify-center rounded-2xl bg-surface-3">
          <Icon name="restaurant" />
        </View>

        <View className="h-12 w-12 items-center justify-center rounded-2xl bg-inv">
          <Icon name="package_2" className="text-inv-ink" />
        </View>
      </View>

      <Pressable
        onPress={() => setTheme(dark ? 'light' : 'dark')}
        className="rounded-full bg-inv px-5 py-3"
      >
        <T w="b7" className="text-inv-ink">
          {dark ? 'Light mode' : 'Dark mode'}
        </T>
      </Pressable>
    </View>
  );
}