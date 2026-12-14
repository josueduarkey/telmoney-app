import { Pressable, View } from 'react-native';

import { colors, spacing } from '../tokens';
import { Text } from './Text';

type Props = { title: string; action?: { label: string; onPress: () => void }; overline?: boolean };

export function SectionHeader({ title, action, overline }: Props) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md }}>
      {overline ? (
        <Text variant="overline" color={colors.muted}>
          {title.toUpperCase()}
        </Text>
      ) : (
        <Text variant="heading" accessibilityRole="header">
          {title}
        </Text>
      )}
      {action && (
        <Pressable accessibilityRole="button" onPress={action.onPress} hitSlop={12} style={{ minHeight: 44, justifyContent: 'center' }}>
          <Text variant="caption" color={colors.ink} style={{ fontFamily: 'Inter_600SemiBold' }}>
            {action.label}
          </Text>
        </Pressable>
      )}
    </View>
  );
}
