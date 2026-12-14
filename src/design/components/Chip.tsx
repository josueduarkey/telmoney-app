import * as Haptics from 'expo-haptics';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, type LayoutChangeEvent } from 'react-native';

import { colors, radii, spacing } from '../tokens';
import { Icon, type IconName } from './Icon';
import { Text } from './Text';

type Props = {
  label: string;
  selected?: boolean;
  icon?: IconName;
  iconColor?: string;
  leading?: ReactNode;
  outline?: boolean;
  accessibilityLabel?: string;
  onPress?: () => void;
  onLayout?: (event: LayoutChangeEvent) => void;
};

export function Chip({ label, selected, icon, iconColor, leading, outline, accessibilityLabel, onPress, onLayout }: Props) {
  const filled = selected && !outline;
  return (
    <Pressable
      accessibilityRole="button"
      onLayout={onLayout}
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ selected }}
      onPress={() => {
        Haptics.selectionAsync();
        onPress?.();
      }}
      style={({ pressed }) => [
        styles.chip,
        filled ? styles.on : selected ? styles.outlined : styles.off,
        pressed && { opacity: 0.8 },
      ]}
    >
      {leading}
      {icon && <Icon name={icon} size={16} color={filled ? '#FFFFFF' : iconColor ?? colors.ink} />}
      {label ? (
        <Text variant="caption" color={filled ? '#FFFFFF' : colors.ink} style={{ fontFamily: selected ? 'Inter_600SemiBold' : 'Inter_500Medium' }}>
          {label}
        </Text>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: 40,
    paddingHorizontal: 14,
    borderRadius: radii.pill,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
  },
  on: { backgroundColor: colors.ink, borderColor: colors.ink },
  off: { backgroundColor: colors.surface, borderColor: colors.lineStrong },
  outlined: { backgroundColor: colors.surfaceAlt, borderColor: colors.ink, borderWidth: 2, paddingHorizontal: 13 },
});
