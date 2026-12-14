import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { colors, fonts, spacing, Text } from '@/design';
import { greeting, longDate } from '@/lib/dates';

function initials(name: string | null | undefined) {
  const words = (name ?? '').trim().split(/\s+/).filter(Boolean);
  return words
    .slice(0, 2)
    .map((word) => word.charAt(0).toLocaleUpperCase('es'))
    .join('');
}

export function HomeHeader({ name }: { name?: string | null }) {
  const firstName = name?.trim().split(/\s+/)[0];
  const now = new Date();
  return (
    <View style={styles.row}>
      <View style={styles.text}>
        <Text variant="footnote" color={colors.muted} style={{ fontFamily: fonts.medium }}>
          {longDate(now)}
        </Text>
        <Text variant="title" accessibilityRole="header" numberOfLines={1} style={styles.title}>
          {firstName ? `${greeting(now)}, ${firstName}` : greeting(now)}
        </Text>
      </View>
      <Pressable accessibilityRole="button" accessibilityLabel="Tu perfil" onPress={() => router.navigate('/perfil')} style={styles.avatar}>
        <Text variant="callout" style={{ fontFamily: fonts.displayBold }}>
          {initials(name) || 'T'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md },
  text: { flex: 1, minWidth: 0, gap: 2 },
  title: { fontSize: 24, lineHeight: 30, letterSpacing: -0.7 },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
