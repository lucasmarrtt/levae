
// Refatorado: organização, formatação e correções de sintaxe sem alterar as regras existentes.

import { Text, type StyleProp, type TextStyle } from 'react-native';
import { useTheme } from '@/theme/ThemeProvider';
import { GLYPHS, type IconName } from './icon-glyphs';

export type { IconName } from './icon-glyphs';

export const ICON_FONTS = {
  KerbSymbols: require('../../../assets/fonts/KerbSymbols.ttf'),
  KerbSymbolsFill: require('../../../assets/fonts/KerbSymbolsFill.ttf'),
  KerbSymbolsLight: require('../../../assets/fonts/KerbSymbolsLight.ttf'),
  KerbSymbolsBold: require('../../../assets/fonts/KerbSymbolsBold.ttf'),
};

type Props = {
  name: IconName;
  size?: number;
  color?: string;
  fill?: boolean;
  weight?: 300 | 400 | 700;
  className?: string;
  style?: StyleProp<TextStyle>;
};

export function Icon({
  name,
  size = 24,
  color,
  fill,
  weight = 400,
  className,
  style,
}: Props) {
  const { c } = useTheme();

  const fontFamily = fill
    ? 'KerbSymbolsFill'
    : weight === 300
      ? 'KerbSymbolsLight'
      : weight === 700
        ? 'KerbSymbolsBold'
        : 'KerbSymbols';

  const hasClassColor = !!className && /\btext-/.test(className);

  return (
    <Text
      accessible={false}
      allowFontScaling={false}
      className={className}
      style={[
        {
          fontFamily,
          fontSize: size,
          lineHeight: size,
          width: size,
          height: size,
          textAlign: 'center',
          includeFontPadding: false,
          textAlignVertical: 'center',
        },
        !hasClassColor && !color ? { color: c.text1 } : null,
        color ? { color } : null,
        style,
      ]}
    >
      {String.fromCodePoint(GLYPHS[name])}
    </Text>
  );
}