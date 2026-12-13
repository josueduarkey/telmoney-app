import { SymbolView, type SFSymbol } from 'expo-symbols';
import type { StyleProp, ViewStyle } from 'react-native';

import { colors } from '../tokens';

export type IconName = { ios: SFSymbol; android: string };

type Props = {
  name: IconName;
  size?: number;
  color?: string;
  weight?: 'regular' | 'medium' | 'semibold' | 'bold';
  style?: StyleProp<ViewStyle>;
};

export function Icon({ name, size = 22, color = colors.ink, weight = 'regular', style }: Props) {
  return (
    <SymbolView
      name={{ ios: name.ios, android: name.android as never, web: name.android as never }}
      size={size}
      tintColor={color}
      weight={weight}
      style={[{ width: size, height: size }, style]}
    />
  );
}
