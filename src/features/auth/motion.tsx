// Refatorado: organização, formatação e correções de sintaxe sem alterar as regras existentes.

import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from 'expo-router';
import type { NativeStackNavigationProp } from 'expo-router/native-stack';
import { useEffect, useState, type ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import { EZ } from '@/components/motion';

export function useFocusActive(delay = 40) {
  const navigation =
    useNavigation<NativeStackNavigationProp<Record<string, object | undefined>>>();

  const [on, setOn] = useState(false);

  useEffect(() => {
    let t: ReturnType<typeof setTimeout> | undefined;

    const show = () => {
      clearTimeout(t);
      t = setTimeout(() => setOn(true), delay);
    };

    const hide = () => {
      clearTimeout(t);
      setOn(false);
    };

    if (navigation.isFocused()) show();

    const subs = [
      navigation.addListener('focus', show),
      navigation.addListener('blur', hide),
      navigation.addListener('transitionStart', (e) => {
        if (!e.data.closing) show();
        else if (!navigation.isFocused()) hide();
      }),
    ];

    return () => {
      clearTimeout(t);
      subs.forEach((off) => off());
    };
  }, [navigation, delay]);

  return on;
}

type RiseProps = {
  on: boolean;
  delay?: number;
  dy?: number;
  scale?: number;
  style?: StyleProp<ViewStyle>;
  children?: ReactNode;
  pointerEvents?: 'box-none' | 'none' | 'auto';
};

export function Rise({
  on,
  delay = 0,
  dy = 18,
  scale = 1,
  style,
  children,
  pointerEvents,
}: RiseProps) {
  return (
    <Animated.View
      pointerEvents={pointerEvents}
      style={[
        style,
        {
          opacity: on ? 1 : 0,
          transform: [
            { translateY: on ? 0 : dy },
            { scale: on ? 1 : scale },
          ],
          transitionProperty: ['opacity', 'transform'],
          transitionDuration: [500, 760],
          transitionDelay: [delay, delay],
          transitionTimingFunction: ['ease', EZ.ez],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
}

const SHINE_W = 60;

const kShine = css.keyframes({
  '0%': {
    transform: [
      { translateX: -1.6 * SHINE_W },
      { skewX: '-20deg' },
    ],
  },
  '55%': {
    transform: [
      { translateX: 4.2 * SHINE_W },
      { skewX: '-20deg' },
    ],
  },
  '100%': {
    transform: [
      { translateX: 4.2 * SHINE_W },
      { skewX: '-20deg' },
    ],
  },
});

export function Shine({
  color = 'rgba(0,0,0,0.08)',
}: {
  color?: string;
}) {
  return (
    <Animated.View
      pointerEvents="none"
      style={{
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: 0,
        width: SHINE_W,
        animationName: kShine,
        animationDuration: 3600,
        animationDelay: 2000,
        animationTimingFunction: 'ease-in-out',
        animationIterationCount: 'infinite',
      }}
    >
      <LinearGradient
        colors={['rgba(0,0,0,0)', color, 'rgba(0,0,0,0)']}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={{ flex: 1 }}
      />
    </Animated.View>
  );
}