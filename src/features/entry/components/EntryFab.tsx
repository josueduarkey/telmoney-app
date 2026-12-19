import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import type { Href } from 'expo-router';
import { useState } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';

import { useOpenOnce } from '@/core/navigation/useOpenOnce';
import { colors, fonts, Icon, icons, spacing, Text, useBottomSpace, type IconName } from '@/design';

const SIZE = 56;
const OPTION = 48;

const options: { label: string; hint: string; icon: IconName; href: Href; name: string }[] = [
  { label: 'Cámara', hint: 'Escanear recibo', icon: icons.camera, href: '/camara', name: 'camara' },
  { label: 'Audio', hint: 'Grabar audio', icon: icons.mic, href: '/audio', name: 'audio' },
];

export function EntryFab() {
  const bottomSpace = useBottomSpace();
  const gate = useOpenOnce();
  const [menu, setMenu] = useState(false);
  const disabled = gate.disabled;
  const bottom = bottomSpace + spacing.lg;

  const openMenu = () => {
    if (disabled) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setMenu(true);
  };

  const pick = (href: Href, name: string) => {
    setMenu(false);
    gate.open(href, name);
  };

  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Anotar gasto, ingreso o transferencia"
        accessibilityHint="Mantén presionado para audio o cámara"
        accessibilityState={{ disabled }}
        accessibilityActions={[{ name: 'longpress', label: 'Audio o cámara' }]}
        onAccessibilityAction={(event) => event.nativeEvent.actionName === 'longpress' && openMenu()}
        disabled={disabled}
        delayLongPress={400}
        onLongPress={openMenu}
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          gate.open('/registro', 'registro');
        }}
        style={({ pressed }) => [styles.fab, { bottom }, disabled && { opacity: 0.45 }, pressed && !disabled && { transform: [{ scale: 0.94 }] }]}
      >
        <Icon name={icons.plus} size={24} color={colors.surface} weight="semibold" />
      </Pressable>

      <Modal visible={menu} transparent animationType="fade" statusBarTranslucent navigationBarTranslucent onRequestClose={() => setMenu(false)}>
        <Pressable accessibilityLabel="Cerrar menú" onPress={() => setMenu(false)} style={StyleSheet.absoluteFill}>
          <BlurView intensity={30} tint="light" style={StyleSheet.absoluteFill} />
          <View style={[StyleSheet.absoluteFill, styles.veil]} />
        </Pressable>
        <View style={[styles.options, { bottom: bottom + SIZE + spacing.lg }]} pointerEvents="box-none">
          {options.map((option) => (
            <Pressable
              key={option.name}
              accessibilityRole="button"
              accessibilityLabel={option.hint}
              onPress={() => pick(option.href, option.name)}
              style={({ pressed }) => [styles.option, pressed && { opacity: 0.8 }]}
            >
              <View style={styles.pill}>
                <Text variant="callout" style={{ fontFamily: fonts.semibold }}>
                  {option.label}
                </Text>
              </View>
              <View style={styles.circle}>
                <Icon name={option.icon} size={22} color={colors.ink} />
              </View>
            </Pressable>
          ))}
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel="Cerrar menú" onPress={() => setMenu(false)} style={[styles.fab, { bottom }]}>
          <Icon name={icons.plus} size={24} color={colors.surface} weight="semibold" style={{ transform: [{ rotate: '45deg' }] }} />
        </Pressable>
      </Modal>
    </>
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
  veil: { backgroundColor: 'rgba(255,255,255,0.7)' },
  options: { position: 'absolute', right: spacing.lg + (SIZE - OPTION) / 2, alignItems: 'flex-end', gap: spacing.lg },
  option: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, minHeight: OPTION },
  pill: { paddingHorizontal: spacing.lg, paddingVertical: spacing.sm, borderRadius: 999, backgroundColor: colors.surface, boxShadow: '0 4px 16px -8px rgba(11,15,13,0.25)' },
  circle: {
    width: OPTION,
    height: OPTION,
    borderRadius: OPTION / 2,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 16px -8px rgba(11,15,13,0.25)',
  },
});
