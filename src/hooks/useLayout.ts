import { useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export function useLayout() {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  const wide = width >= 700 && width >= height * 1.05;
  const short = height < 700;

  return {
    width,
    height,
    insets,
    wide,
    short,
    contentWidth: wide ? Math.min(660, width - 48) : width,
    sheetWidth: wide ? Math.min(520, width - 32) : width,
    stackWidth: wide ? Math.min(620, width - 48) : width,
  };
}