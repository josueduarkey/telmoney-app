import { StyleSheet, View } from 'react-native';

import { formatMoney } from '@/lib/money';

import { colors, radii, spacing } from '../tokens';
import { Text } from './Text';

type Props = { label: string; amount: number; color?: string; dot?: string };

export function StatChip({ label, amount, color = colors.ink, dot }: Props) {
  return (
    <View accessible accessibilityLabel={`${label}, ${formatMoney(amount)}`} style={styles.chip}>
      <View style={styles.label}>
        {dot ? <View style={[styles.dot, { backgroundColor: dot }]} /> : null}
        <Text variant="footnote" color={colors.muted} style={styles.labelText}>
          {label}
        </Text>
      </View>
      <Text variant="amount" color={color} tabular numberOfLines={1}>
        {formatMoney(amount)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: { flex: 1, gap: spacing.xxs, paddingVertical: spacing.sm, paddingHorizontal: spacing.md, borderRadius: radii.md, backgroundColor: 'rgba(255,255,255,0.7)' },
  label: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  labelText: { flexShrink: 1 },
  dot: { width: 8, height: 8, borderRadius: 4 },
});
