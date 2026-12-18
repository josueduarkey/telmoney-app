import { View } from 'react-native';

import { colors, spacing, Text } from '@/design';

export function StepIntro({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <View style={{ gap: spacing.sm }}>
      <Text variant="title" accessibilityRole="header">
        {title}
      </Text>
      <Text variant="callout" color={colors.muted}>
        {subtitle}
      </Text>
    </View>
  );
}
