import { View } from 'react-native';

import { colors, radii, spacing } from '../tokens';
import { Icon } from './Icon';
import { icons } from './icons';
import { Text } from './Text';

export function Feedback({ message, tone = 'error' }: { message: string; tone?: 'error' | 'info' }) {
  const palette = tone === 'error' ? { bg: colors.dangerTint, fg: colors.danger } : { bg: colors.surfaceAlt, fg: colors.inkSoft };
  return (
    <View
      accessibilityLiveRegion="polite"
      accessibilityRole="alert"
      style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm, padding: spacing.md, borderRadius: radii.md, backgroundColor: palette.bg }}
    >
      <Icon name={icons.warning} size={18} color={palette.fg} />
      <Text variant="callout" color={palette.fg} style={{ flex: 1 }}>
        {message}
      </Text>
    </View>
  );
}
