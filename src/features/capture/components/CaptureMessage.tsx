import { View } from 'react-native';

import { Button, colors, IconTile, spacing, Text, tones, type IconName } from '@/design';

type Action = { label: string; onPress: () => void };

type Props = { icon: IconName; title: string; text: string; primary: Action; secondary?: Action };

/** For the moments nothing can be proposed: no permission, not understood, or not available yet. */
export function CaptureMessage({ icon, title, text, primary, secondary }: Props) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', gap: spacing.xl }}>
      <View style={{ alignItems: 'center', gap: spacing.md }}>
        <IconTile icon={icon} tone={tones.gray} size={56} />
        <Text variant="title" align="center" accessibilityRole="header">
          {title}
        </Text>
        <Text variant="callout" color={colors.muted} align="center">
          {text}
        </Text>
      </View>
      <View style={{ gap: spacing.sm }}>
        <Button label={primary.label} onPress={primary.onPress} />
        {secondary ? <Button label={secondary.label} variant="ghost" onPress={secondary.onPress} /> : null}
      </View>
    </View>
  );
}
