import { StyleSheet, View } from 'react-native';

import { formatMoney } from '@/lib/money';

import { colors, radii, spacing } from '../tokens';
import { Text } from './Text';

type Props = { label: string; amount: number; color?: string };

export function StatChip({ label, amount, color = colors.ink }: Props) {
  return (
    <View accessible accessibilityLabel={`${label}, ${formatMoney(amount)}`} style={styles.chip}>
      <Text variant="footnote" color={colors.muted} numberOfLines={1}>
        {label}
      </Text>
      <Text variant="amount" color={color} tabular numberOfLines={1}>
        {formatMoney(amount)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: { flex: 1, gap: spacing.xxs, paddingVertical: spacing.sm, paddingHorizontal: spacing.md, borderRadius: radii.md, backgroundColor: 'rgba(255,255,255,0.7)' },
});
