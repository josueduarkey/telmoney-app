import * as Haptics from 'expo-haptics';
import { Pressable, StyleSheet } from 'react-native';

import { colors, radii, spacing } from '../tokens';
import { Icon, type IconName } from './Icon';
import { Text } from './Text';

type Props = {
  label: string;
  selected?: boolean;
  icon?: IconName;
  iconColor?: string;
  onPress?: () => void;
};

export function Chip({ label, selected, icon, iconColor, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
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
      {icon && <Icon name={icon} size={16} color={selected ? '#FFFFFF' : iconColor ?? colors.ink} />}
      <Text variant="caption" color={selected ? '#FFFFFF' : colors.ink} style={{ fontFamily: 'Inter_600SemiBold' }}>
        {label}
      </Text>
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
