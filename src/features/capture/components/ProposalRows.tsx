import { Pressable, StyleSheet, View } from 'react-native';

import { colors, Icon, icons, radii, spacing, Text } from '@/design';

export type ProposalRow = { label: string; value: string | null; missing: string };

export function ProposalRows({ rows, onEdit }: { rows: ProposalRow[]; onEdit: () => void }) {
  return (
    <View style={{ gap: spacing.sm }}>
      <View style={styles.list}>
        {rows.map((row, index) => (
          <Pressable
            key={row.label}
            accessibilityRole="button"
            accessibilityLabel={`${row.label}: ${row.value ?? row.missing}. Cambiar`}
            onPress={onEdit}
            style={({ pressed }) => [styles.row, index > 0 && styles.line, pressed && { backgroundColor: colors.surfaceAlt }]}
          >
            <Text color={colors.muted} style={{ flex: 1 }}>
              {row.label}
            </Text>
            <Text variant="bodyStrong" color={row.value ? colors.ink : colors.muted}>
              {row.value ?? row.missing}
            </Text>
            <Icon name={icons.chevron} size={16} color={colors.muted} />
          </Pressable>
        ))}
      </View>
      <Text variant="caption" color={colors.muted}>
        Toca un dato para cambiarlo.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  list: { borderWidth: 1, borderColor: colors.line, borderRadius: radii.lg, overflow: 'hidden' },
  row: { minHeight: 52, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingHorizontal: spacing.lg },
  line: { borderTopWidth: 1, borderTopColor: colors.line },
});
