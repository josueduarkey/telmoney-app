import { StyleSheet, View } from 'react-native';

import { colors, Icon, icons, radii, spacing, Text } from '@/design';

import { StepIntro } from './StepIntro';

type Props = { name: string; rows: { title: string; text: string }[] };

export function DoneStep({ name, rows }: Props) {
  return (
    <>
      <View style={styles.badge}>
        <Icon name={icons.check} size={32} color={colors.surface} weight="semibold" />
      </View>
      <StepIntro title={name ? `¡Listo, ${name}!` : '¡Listo!'} subtitle="Tu Telmoney está armado. Esto es lo que preparamos:" />
      <View style={styles.list}>
        {rows.map((row, index) => (
          <View key={row.title} style={[styles.row, index > 0 && styles.line]}>
            <Icon name={icons.check} size={18} color={colors.brandDark} />
            <View style={{ flex: 1 }}>
              <Text variant="bodyStrong">{row.title}</Text>
              <Text variant="caption" color={colors.muted}>
                {row.text}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  badge: { width: 64, height: 64, borderRadius: 32, backgroundColor: colors.brand, alignItems: 'center', justifyContent: 'center' },
  list: { borderWidth: 1, borderColor: colors.line, borderRadius: radii.lg, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg },
  line: { borderTopWidth: 1, borderTopColor: colors.line },
});
