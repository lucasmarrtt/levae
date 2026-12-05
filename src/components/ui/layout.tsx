import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import type { ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View,
  type ScrollViewProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { useLayout } from '@/hooks/useLayout';
import { useTheme } from '@/theme/ThemeProvider';
import { FadeUp } from '../motion';
import { IconButton } from './press';
import { T } from './text';

export function useTopPad(extra = 4) {
  const { insets } = useLayout();
  return Math.max(insets.top, 24) + extra;
}

export function useBottomPad(min = 16) {
  const { insets } = useLayout();
  return Math.max(insets.bottom, min);
}

export function ScreenHeader({
  title,
  right,
  onBack,
  border,
  bg,
  style,
  backVariant = 'surface',
  titleSize = 17,
}: {
  title?: string;
  right?: ReactNode;
  onBack?: () => void;
  border?: boolean;
  bg?: string;
  style?: StyleProp<ViewStyle>;
  backVariant?: 'surface' | 'bg';
  titleSize?: number;
}) {
  const router = useRouter();
  const { c } = useTheme();
  const top = useTopPad();

  return (
    <View
      style={[
        {
          paddingTop: top,
          paddingHorizontal: 16,
          paddingBottom: 8,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          backgroundColor: bg,
        },
        border ? { borderWidth: 1, borderColor: c.line } : null,
        style,
      ]}
    >
      <IconButton
        icon="arrow_back"
        label="Back"
        variant={backVariant}
        iconSize={22}
        onPress={onBack ?? (() => router.back())}
      />

      {title ? (
        <T w="d7" s={titleSize} center numberOfLines={1} style={{ flex: 1 }}>
          {title}
        </T>
      ) : (
        <View style={{ flex: 1 }} />
      )}

      {right ?? <View style={{ width: 44 }} />}
    </View>
  );
}

export function BottomBar({
  children,
  style,
  border = true,
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  border?: boolean;
}) {
  const { c } = useTheme();
  const bottom = useBottomPad();

  return (
    <View
      style={[
        {
          paddingTop: 12,
          paddingHorizontal: 20,
          paddingBottom: bottom,
          gap: 8,
          backgroundColor: c.bg,
        },
        border ? { borderWidth: 1, borderTopColor: c.line } : null,
        style,
      ]}
    >
      {children}
    </View>
  );
}

type ScreenProps = {
  children: ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
  bg?: 'bg' | 'surface2' | 'black';
  scroll?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
  animate?: boolean;
  statusBar?: 'auto' | 'light' | 'dark';
  keyboard?: boolean;
  scrollProps?: Omit<ScrollViewProps, 'contentContainerStyle'>;
  overlay?: ReactNode;
};

export function Screen({
  children,
  header,
  footer,
  bg = 'bg',
  scroll = true,
  contentStyle,
  animate = true,
  statusBar = 'auto',
  keyboard,
  scrollProps,
  overlay,
}: ScreenProps) {
  const { c, dark } = useTheme();
  const { wide, stackWidth } = useLayout();
  const bottom = useBottomPad(20);

  const background =
    bg === 'surface2' ? c.surface2 : bg === 'black' ? '#0B0B0B' : c.bg;

  const content = scroll ? (
    <ScrollView
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      {...scrollProps}
      style={[{ flex: 1 }, scrollProps?.style]}
      contentContainerStyle={[
        {
          paddingTop: 8,
          paddingHorizontal: 20,
          paddingBottom: footer ? 24 : bottom + 20,
          gap: 14,
        },
        contentStyle,
      ]}
    >
      {animate ? (
        <FadeUp
          dy={28}
          delay={120}
          duration={560}
          style={{ gap: (flatten(contentStyle)?.gap as number) ?? 14 }}
        >
          {children}
        </FadeUp>
      ) : (
        children
      )}
    </ScrollView>
  ) : animate ? (
    <FadeUp dy={28} delay={120} duration={560} style={{ flex: 1 }}>
      {children}
    </FadeUp>
  ) : (
    <View style={{ flex: 1 }}>{children}</View>
  );

  const body = (
    <View style={{ flex: 1, backgroundColor: background }}>
      {header}
      {content}
      {footer}
      {overlay}
    </View>
  );

  const inner = keyboard ? (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {body}
    </KeyboardAvoidingView>
  ) : (
    body
  );

  const sb =
    statusBar === 'auto'
      ? bg === 'black'
        ? 'light'
        : dark
          ? 'light'
          : dark
      : statusBar;

  if (!wide) {
    return (
      <View style={{ flex: 1, backgroundColor: background }}>
        <StatusBar style={sb} />
        {inner}
      </View>
    );
  }

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: c.desk,
        alignItems: 'center',
      }}
    >
      <StatusBar style={sb} />

      <View
        style={{
          flex: 1,
          width: stackWidth,
          backgroundColor: background,
          boxShadow: `0px 0px 1px ${c.line}, 0px 30px 80px rgba(0,0,0,0.18)`,
        }}
      >
        {inner}
      </View>
    </View>
  );
}

function flatten(s: StyleProp<ViewStyle>): ViewStyle | undefined {
  if (!s) return undefined;

  if (Array.isArray(s)) {
    return Object.assign(
      {},
      ...s.map((x) => flatten(x as StyleProp<ViewStyle>)),
    );
  }

  return s as ViewStyle;
}

export function PageTitle({
  title,
  lede,
  size = 32,
}: {
  title: string;
  lede?: string;
  size?: number;
}) {
  return (
    <View
      style={{
        gap: 8,
        paddingTop: 4,
        paddingHorizontal: 2,
        paddingBottom: 4,
      }}
    >
      <T w="d8" s={size} lh={1.02} ls={-0.035}>
        {title}
      </T>

      {lede ? (
        <T w="b5" s={14.5} lh={1.5} className="text-text-2">
          {lede}
        </T>
      ) : null}
    </View>
  );
}