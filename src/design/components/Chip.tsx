import * as Haptics from 'expo-haptics';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { colors, radii, spacing } from '../tokens';
import { Icon, type IconName } from './Icon';
import { Text } from './Text';

type Props = {
  label: string;
  selected?: boolean;
  icon?: IconName;
  iconColor?: string;
  leading?: ReactNode;
  accessibilityLabel?: string;
  onPress?: () => void;
};

export function Chip({ label, selected, icon, iconColor, leading, accessibilityLabel, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ selected }}
      onPress={() => {
        Haptics.selectionAsync();
        onPress?.();
      }}
      style={({ pressed }) => [
        styles.chip,
        selected ? styles.on : styles.off,
        pressed && { opacity: 0.8 },
      ]}
    >
      {leading}
      {icon && <Icon name={icon} size={16} color={selected ? '#FFFFFF' : iconColor ?? colors.ink} />}
      {label ? (
        <Text variant="caption" color={selected ? '#FFFFFF' : colors.ink} style={{ fontFamily: 'Inter_600SemiBold' }}>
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
});
