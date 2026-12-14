import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { colors, Icon, icons, radii, spacing, Text, useBottomSpace } from '@/design';

const SIZE = 56;

const options = [
  { label: 'Anotar un gasto fijo', href: '/nuevo-gasto-fijo' },
  { label: 'Agregar una suscripción', href: '/nueva-suscripcion' },
] as const;

export function BudgetAddMenu() {
  const bottomSpace = useBottomSpace();
  const [open, setOpen] = useState(false);
  const bottom = bottomSpace + spacing.lg;

  const choose = (href: (typeof options)[number]['href']) => {
    setOpen(false);
    router.push(href);
  };

  return (
    <>
      {open ? <Pressable accessibilityLabel="Cerrar menú" style={[StyleSheet.absoluteFill, styles.scrim]} onPress={() => setOpen(false)} /> : null}
      {open ? (
        <View accessibilityRole="menu" style={[styles.menu, { bottom: bottom + SIZE + spacing.md }]}>
          {options.map((option) => (
            <Pressable
              key={option.href}
              accessibilityRole="menuitem"
              accessibilityLabel={option.label}
              onPress={() => {
                Haptics.selectionAsync();
                choose(option.href);
              }}
              style={({ pressed }) => [styles.option, pressed && { opacity: 0.75 }]}
            >
              <Text variant="bodyStrong">{option.label}</Text>
            </Pressable>
          ))}
        </View>
      ) : null}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={open ? 'Cerrar' : 'Agregar'}
        accessibilityState={{ expanded: open }}
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          setOpen((current) => !current);
        }}
        style={({ pressed }) => [styles.fab, { bottom }, pressed && { transform: [{ scale: 0.94 }] }]}
      >
        <Icon name={open ? icons.close : icons.plus} size={24} color={colors.surface} weight="semibold" />
      </Pressable>
    </>
  );
}

const styles = StyleSheet.create({
  scrim: { backgroundColor: colors.overlay, zIndex: 6 },
  menu: { position: 'absolute', right: spacing.lg, alignItems: 'flex-end', gap: spacing.sm, zIndex: 7 },
  option: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    borderRadius: radii.pill,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    boxShadow: '0 8px 24px -12px rgba(11,15,13,0.28)',
  },
  fab: {
    position: 'absolute',
    right: spacing.lg,
    width: SIZE,
    height: SIZE,
    borderRadius: SIZE / 2,
    backgroundColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 8,
    boxShadow: '0 8px 24px -12px rgba(11,15,13,0.28)',
  },
});
