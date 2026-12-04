import { Pressable, Text, View } from 'react-native';



import { useApp } from '@/store/app';
import { useTheme } from '@/theme/ThemeProvider';

/**
 * The playground: shows what the design system has built so far.
 * It becomes the start screen with the routes.
 */
export default function Index() {
  const { dark } = useTheme();
  const setTheme = useApp((s) => s.setTheme);

  return (
    <View className="flex-1 items-center justify-center gap-4 bg-bg px-6">
      <Text className="text-3xl font-bold text-text-1">
        Kerb
      </Text>

      <Text className="text-base text-text-3">
        Built from an empty folder.
      </Text>

      <View className="flex-row gap-2">
        <View className="h-12 w-12 rounded-2xl bg-accent" />
        <View className="h-12 w-12 rounded-2xl bg-surface-3" />
        <View className="h-12 w-12 rounded-2xl bg-inv" />
      </View>

      <Pressable
        onPress={() => setTheme(dark ? 'light' : 'dark')}
        className="rounded-full bg-inv px-5 py-3"
      >
        <Text className="font-bold text-inv-ink">
          {dark ? 'Light mode' : 'Dark mode'}
        </Text>
      </Pressable>
    </View>
  );
}