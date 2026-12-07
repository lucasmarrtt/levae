import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  Pressable,
  ScrollView,
  View,
  type ScrollViewProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import {
  Gesture,
  GestureDetector,
} from 'react-native-gesture-handler';
import Animated, {
  type SharedValue,
  Easing,
  interpolate,
  useAnimatedKeyboard,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { Icon, type IconName } from '@/components/ui/icon';
import { IconButton } from '@/components/ui/press';
import { T } from '@/components/ui/text';
import { useLayout } from '@/hooks/useLayout';
import { closeSheet } from '@/store/ui';
import { EASE } from '@/theme/tokens';
import { useTheme } from '@/theme/ThemeProvider';
import { FadeUp } from '../motion';

const SHEET_EASE = Easing.bezier(...EASE.sheet);

function makeDragPan(drag: SharedValue<number>) {
  return Gesture.Pan()
    .activeOffsetY(8)
    .failOffsetX([-24, 24])
    .onUpdate((e) => {
      drag.value =
        Math.max(0, e.translationY) +
        Math.min(0, e.translationY) * 0.15;
    })
    .onEnd((e) => {
      if (e.translationY > 110 || e.velocityY > 900) {
        scheduleOnRN(closeSheet);
      } else {
        drag.value = withSpring(0, {
          damping: 20,
          stiffness: 240,
        });
      }
    });
}

const SheetDrag = createContext<SharedValue<number> | null>(null);

export function SheetDragArea({
  children,
}: {
  children: ReactNode;
}) {
  const drag = useContext(SheetDrag);
  const pan = useMemo(
    () => (drag ? makeDragPan(drag) : null),
    [drag],
  );

  if (!pan) return <>{children}</>;

  return (
    <GestureDetector gesture={pan}>
      {children}
    </GestureDetector>
  );
}

type SheetProps = {
  open: boolean;
  onExited?: () => void;
  maxHeight?: number;
  zIndex?: number;
  radius?: number;
  children: ReactNode;
};

export function Sheet({
  open,
  onExited,
  maxHeight = 0.9,
  zIndex = 71,
  radius = 32,
  children,
}: SheetProps) {
  const { c } = useTheme();
  const { height: winH, wide, sheetWidth, width } = useLayout();

  const p = useSharedValue(0);
  const drag = useSharedValue(0);
  const h = useSharedValue(winH);
  const kb = useAnimatedKeyboard();

  useEffect(() => {
    drag.value = 0;

    p.value = withTiming(
      open ? 1 : 0,
      {
        duration: 520,
        easing: SHEET_EASE,
      },
      (done) => {
        if (done && !open && onExited) {
          scheduleOnRN(onExited);
        }
      },
    );
  }, [open]);

  const pan = useMemo(() => makeDragPan(drag), [drag]);

  const panel = useAnimatedStyle(() => ({
    transform: [
      {
        translateY:
          interpolate(p.value, [0, 1], [h.value * 1.1 + 40, 0]) +
          drag.value -
          kb.height.value,
      },
    ],
  }));

  return (
    <Animated.View
      pointerEvents={open ? 'box-none' : 'none'}
      onLayout={(e) => {
        h.value = e.nativeEvent.layout.height;
      }}
      style={[
        {
          position: 'absolute',
          zIndex,
          maxHeight: wide ? winH - 70 : winH * maxHeight,
          backgroundColor: c.bg,
          overflow: 'hidden',
          boxShadow: '0px -24px 70px rgba(0,0,0,0.3)',
        },
        wide
          ? {
              bottom: 14,
              left: (width - sheetWidth) / 2,
              width: sheetWidth,
              borderRadius: 30,
            }
          : {
              bottom: 0,
              left: 0,
              right: 0,
              borderTopLeftRadius: radius,
              borderTopRightRadius: radius,
            },
        panel,
      ]}
    >
      <GestureDetector gesture={pan}>
        <View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 24,
            zIndex: 2,
          }}
        />
      </GestureDetector>

      <SheetDrag.Provider value={drag}>
        {children}
      </SheetDrag.Provider>
    </Animated.View>
  );
}

export function SheetHandle() {
  const { c } = useTheme();

  return (
    <View
      style={{
        alignSelf: 'center',
        width: 40,
        height: 5,
        borderRadius: 3,
        backgroundColor: c.lineStrong,
      }}
    />
  );
}

export function SheetHeader({
  icon,
  iconFill = true,
  tone = 'accent',
  title,
  sub,
  right,
  close = true,
  children,
}: {
  icon?: IconName;
  iconFill?: boolean;
  tone?: 'accent' | 'surface';
  title: ReactNode;
  sub?: ReactNode;
  right?: ReactNode;
  close?: boolean;
  children?: ReactNode;
}) {
  const { c } = useTheme();

  return (
    <SheetDragArea>
      <View
        style={{
          paddingTop: 10,
          paddingHorizontal: 20,
          paddingBottom: 14,
          gap: 14,
        }}
      >
        <SheetHandle />

        <FadeUp
          dy={22}
          delay={40}
          duration={600}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 14,
          }}
        >
          {icon ? (
            <View
              style={{
                width: 48,
                height: 48,
                borderRadius: 16,
                backgroundColor:
                  tone === 'accent' ? c.accent : c.surface2,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon
                name={icon}
                size={25}
                fill={iconFill}
                color={tone === 'accent' ? c.accentInk : c.text1}
              />
            </View>
          ) : null}

          <View
            style={{
              flex: 1,
              minWidth: 0,
              gap: 3,
            }}
          >
            {typeof title === 'string' ? (
              <T w="d8" s={22} lh={1.05} ls={-0.02}>
                {title}
              </T>
            ) : (
              title
            )}

            {sub ? (
              typeof sub === 'string' ? (
                <T
                  w="b5"
                  s={13}
                  lh={1.35}
                  className="text-text-3"
                >
                  {sub}
                </T>
              ) : (
                sub
              )
            ) : null}
          </View>

          {right}

          {close ? (
            <IconButton
              icon="close"
              label="Close"
              size={40}
              iconSize={20}
              onPress={closeSheet}
            />
          ) : null}
        </FadeUp>

        {children}
      </View>
    </SheetDragArea>
  );
}

export function SheetBody({
  children,
  style,
  ...rest
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
} & Omit<ScrollViewProps, 'contentContainerStyle'>) {
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      style={{
        flexGrow: 0,
        flexShrink: 1,
      }}
      contentContainerStyle={[
        {
          paddingHorizontal: 20,
          paddingBottom: 18,
          gap: 12,
        },
        style,
      ]}
      {...rest}
    >
      {children}
    </ScrollView>
  );
}

export function SheetFooter({
  children,
  style,
  row,
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  row?: boolean;
}) {
  const { c } = useTheme();
  const { insets, wide } = useLayout();

  return (
    <View
      style={[
        {
          paddingTop: 12,
          paddingHorizontal: 20,
          paddingBottom: wide ? 18 : Math.max(insets.bottom, 18),
          borderTopWidth: 1,
          borderTopColor: c.line,
          backgroundColor: c.bg,
          gap: 8,
          flexDirection: row ? 'row' : 'column',
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

export function SheetIn({
  delay,
  children,
  style,
}: {
  delay: number;
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <FadeUp
      dy={22}
      delay={delay}
      duration={600}
      style={style}
    >
      {children}
    </FadeUp>
  );
}

export function Scrim({
  visible,
  onPress,
  zIndex = 70,
}: {
  visible: boolean;
  onPress: () => void;
  zIndex?: number;
}) {
  const { c } = useTheme();
  const [mounted, setMounted] = useState(visible);

  if (visible && !mounted) {
    setMounted(true);
  }

  if (!mounted) return null;

  return (
    <Animated.View
      pointerEvents={visible ? 'auto' : 'none'}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex,
        backgroundColor: c.scrim,
        opacity: visible ? 1 : 0,
        transitionProperty: 'opacity',
        transitionDuration: 300,
      }}
      onCSSTransitionEnd={() => {
        if (!visible) setMounted(false);
      }}
    >
      <Pressable
        accessibilityLabel="Close"
        style={{ flex: 1 }}
        onPress={onPress}
      />
    </Animated.View>
  );
}