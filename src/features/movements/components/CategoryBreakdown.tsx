import { StyleSheet, View } from 'react-native';

import { categoryLabel, categoryStyle, colors, radii, spacing, Text } from '@/design';
import { formatMoney } from '@/lib/money';

import type { CategorySlice } from '../grouping';

type Props = { slices: CategorySlice[]; limit?: number };

export function CategoryBreakdown({ slices, limit = 5 }: Props) {
  const visible = slices.slice(0, limit);
  return (
    <View style={{ gap: spacing.md }}>
      <View style={styles.bar} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        {visible.map((slice) => (
          <View key={slice.name} style={{ flex: slice.share, backgroundColor: categoryStyle(slice.name).solid }} />
        ))}
      </View>
      {visible.map((slice) => (
        <View key={slice.name} style={styles.row} accessible accessibilityLabel={`${categoryLabel(slice.name)}, ${formatMoney(slice.amount)}`}>
          <View style={[styles.dot, { backgroundColor: categoryStyle(slice.name).solid }]} />
          <Text style={{ flex: 1 }} numberOfLines={1}>
            {categoryLabel(slice.name)}
          </Text>
          <Text variant="amount" tabular>
            {formatMoney(slice.amount)}
          </Text>
          <Text variant="caption" color={colors.muted} tabular style={styles.pct}>
            {Math.round(slice.share * 100)}%
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', height: 10, borderRadius: radii.pill, overflow: 'hidden', gap: 2 },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, minHeight: 32 },
  dot: { width: 10, height: 10, borderRadius: 5 },
  pct: { width: 40, textAlign: 'right' },
});
