import { View } from 'react-native';

import { colors, radii } from '../tokens';

type Props = { value: number; color?: string; label?: string };

export function ProgressBar({ value, color = colors.brand, label }: Props) {
  const clamped = Math.min(Math.max(value, 0), 1);
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityValue={{ min: 0, max: 100, now: Math.round(clamped * 100) }}
      style={{ height: 8, borderRadius: radii.pill, backgroundColor: colors.surfaceSunken, overflow: 'hidden' }}
    >
      <View style={{ width: `${clamped * 100}%`, height: '100%', borderRadius: radii.pill, backgroundColor: color }} />
    </View>
  );
}
