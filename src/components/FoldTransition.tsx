// Refatorado: organização, formatação e correções de sintaxe sem alterar as regras existentes.

import { useHinge } from 'expo-hinge';
import { useEffect, useRef, type ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { useLayout } from '@/hooks/useLayout';
import { EASE } from '@/theme/tokens';
import { useTheme } from '@/theme/ThemeProvider';

export function FoldTransition({ children }: { children: ReactNode }) {
  const hinge = useHinge();
  const { wide } = useLayout();
  const { c } = useTheme();

  const key = `${wide ? 'wide' : 'narrow'}:${hinge?.status === 'closed' ? 'closed' : 'open'}`;

  const prev = useRef(key);
  const veil = useSharedValue(0);

  useEffect(() => {
    if (prev.current === key) return;

    prev.current = key;

    veil.value = withSequence(
      withTiming(1, { duration: 120 }),
      withTiming(0, {
        duration: 520,
        easing: Easing.bezier(...EASE.ez),
      }),
    );
  }, [key, veil]);

  const style = useAnimatedStyle(() => ({
    opacity: veil.value,
  }));

  return (
    <>
      {children}

      <Animated.View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFill,
          {
            backgroundColor: c.bg,
            zIndex: 200,
          },
          style,
        ]}
      />
    </>
  );
}