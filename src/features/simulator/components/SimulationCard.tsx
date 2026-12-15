import { StyleSheet, View } from 'react-native';

import { colors, Icon, icons, radii, spacing, Text } from '@/design';
import { formatMoney } from '@/lib/money';

import type { Simulation } from '../simulate';

export type SimulationRow = { label: string; before: number; after: number };

type Props = { simulation: Simulation | null; rows: SimulationRow[] };

const marks = { fits: icons.check, tight: icons.warning, short: icons.close };

export function SimulationCard({ simulation, rows }: Props) {
  return (
    <View style={styles.card}>
      <View accessibilityLiveRegion="polite" style={styles.verdict}>
        {simulation ? <Icon name={marks[simulation.verdict]} size={20} weight="semibold" color={simulation.verdict === 'fits' ? colors.brandDark : colors.ink} /> : null}
        <View style={{ flex: 1, gap: 2 }}>
          <Text variant="bodyStrong">{simulation?.title ?? '¿Cuánto cuesta?'}</Text>
          <Text variant="caption" color={colors.muted}>
            {simulation?.detail ?? 'Escribe el precio y te decimos cómo quedarías.'}
          </Text>
        </View>
      </View>
      <View style={[styles.row, styles.head]}>
        <Text variant="footnote" color={colors.muted} style={styles.label} />
        <Text variant="footnote" color={colors.muted} style={styles.value}>
          Hoy
        </Text>
        <Text variant="footnote" color={colors.muted} style={styles.value}>
          Si lo compras
        </Text>
      </View>
      {rows.map((row) => (
        <View key={row.label} style={styles.row}>
          <Text variant="caption" numberOfLines={1} style={styles.label}>
            {row.label}
          </Text>
          <Text variant="amount" color={colors.muted} tabular numberOfLines={1} adjustsFontSizeToFit style={styles.value}>
            {formatMoney(row.before)}
          </Text>
          <Text variant="amount" tabular numberOfLines={1} adjustsFontSizeToFit style={styles.value}>
            {formatMoney(row.after)}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { gap: spacing.sm, padding: spacing.lg, borderRadius: radii.lg, borderWidth: 1, borderColor: colors.line },
  verdict: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, minHeight: 58 },
  head: { borderTopWidth: 1, borderTopColor: colors.line, paddingTop: spacing.sm },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  label: { flex: 1.2 },
  value: { flex: 1, textAlign: 'right' },
});
