import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

import { useOpenOnce } from '@/core/navigation/useOpenOnce';
import { colors, Icon, icons, spacing, useBottomSpace } from '@/design';

const SIZE = 56;

export function EntryFab({ once }: { once?: boolean }) {
  const bottomSpace = useBottomSpace();
  const gate = useOpenOnce();
  const disabled = once && gate.disabled;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Registrar movimiento"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        if (once) gate.open('/registro', 'registro');
        else router.push('/registro');
      }}
      style={({ pressed }) => [styles.fab, { bottom: bottomSpace + spacing.lg }, disabled && { opacity: 0.45 }, pressed && !disabled && { transform: [{ scale: 0.94 }] }]}
    >
      <Icon name={icons.plus} size={24} color={colors.surface} weight="semibold" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    right: spacing.lg,
    width: SIZE,
    height: SIZE,
    borderRadius: SIZE / 2,
    backgroundColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 8px 24px -12px rgba(11,15,13,0.28)',
  },
});
