/**
 * Learn more about light and dark modes:
 * https://docs.expo.dev/guides/color-schemes/
 */

import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export function useThemeColor(
  props: { light?: string; dark?: string },
  colorName: keyof typeof Colors.light & keyof typeof Colors.dark
) {
  // For now, always use the light theme (user prefers plain white UI).
  const theme: 'light' = 'light';
  const colorFromProps = props[theme];

  if (colorFromProps) {
    return colorFromProps as string;
  } else {
    return Colors[theme][colorName];
  }
}
