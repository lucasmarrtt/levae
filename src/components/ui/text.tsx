// Refatorado: organização, formatação e correções de sintaxe sem alterar as regras existentes.

import { Text, type TextProps, type TextStyle } from 'react-native';
import { useTheme } from '@/theme/ThemeProvider';

export type FontW =
  | 'd5'
  | 'd6'
  | 'd7'
  | 'd8'
  | 'b4'
  | 'b5'
  | 'b6'
  | 'b7';

export const FONT_FAMILY: Record<FontW, string> = {
  d5: 'Archivo_500Medium',
  d6: 'Archivo_600SemiBold',
  d7: 'Archivo_700Bold',
  d8: 'Archivo_800ExtraBold',
  b4: 'Figtree_400Regular',
  b5: 'Figtree_500Medium',
  b6: 'Figtree_600SemiBold',
  b7: 'Figtree_700Bold',
};

export function font(
  w: FontW,
  s: number,
  lh?: number,
  ls?: number,
): TextStyle {
  return {
    fontFamily: FONT_FAMILY[w],
    fontSize: s,
    ...(lh ? { lineHeight: Math.round(s * lh * 10) / 10 } : null),
    ...(ls ? { letterSpacing: Math.round(s * ls * 100) / 100 } : null),
  };
}

export type TProps = TextProps & {
  w?: FontW;
  s?: number;
  lh?: number;
  ls?: number;
  color?: string;
  tnum?: boolean;
  upper?: boolean;
  center?: boolean;
  className?: string;
};

export function T({
  w = 'b5',
  s = 15,
  lh,
  ls,
  color,
  tnum,
  upper,
  center,
  className,
  style,
  ...rest
}: TProps) {
  const { c } = useTheme();

  const hasClassColor =
    !!className &&
    /\btext-(?!(\?|[\d]|left|right|center|xs|sm|base|lg|xl|\d))/.test(
      className,
    );

  return (
    <Text
      maxFontSizeMultiplier={1.3}
      {...rest}
      className={className}
      style={[
        font(w, s, lh, ls),
        { includeFontPadding: false },
        !hasClassColor && !color ? { color: c.text1 } : null,
        color ? { color } : null,
        tnum ? { fontVariant: ['tabular-nums'] } : null,
        upper ? { textTransform: 'uppercase' } : null,
        center ? { textAlign: 'center' } : null,
        style,
      ]}
    />
  );
}

export function Eyebrow({
  children,
  className,
  style,
  ...rest
}: TextProps & {
  className?: string;
}) {
  return (
    <T
      w="b7"
      s={12}
      ls={0.08}
      upper
      className={['text-text-3', className].filter(Boolean).join(' ')}
      style={style}
      {...rest}
    >
      {children}
    </T>
  );
}