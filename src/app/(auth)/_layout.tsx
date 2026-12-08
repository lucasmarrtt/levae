import { Stack } from 'expo-router';
import { useTheme } from '@/theme/ThemeProvider';

export default function AuthLayout() {
  const { c } = useTheme();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        gestureEnabled: true,
        fullScreenGestureEnabled: true,
        contentStyle: {
          backgroundColor: c.bg,
        },
      }}
    >
      <Stack.Screen
        name="splash"
        options={{
          animation: 'none',
          gestureEnabled: false,
          contentStyle: {
            backgroundColor: '#000000',
          },
        }}
      />

      <Stack.Screen
        name="welcome"
        options={{
          gestureEnabled: false,
          contentStyle: {
            backgroundColor: '#000000',
          },
        }}
      />
    </Stack>
  );
}