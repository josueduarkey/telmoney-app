import { Pressable, StyleSheet, View } from 'react-native';

import { categoryLabel, categoryStyle, colors, fonts, Icon, IconTile, icons, spacing, Text, typography } from '@/design';
import type { CategorySlice } from '@/features/movements';
import { formatMoney } from '@/lib/money';

import { percent } from '../useSpending';

type Props = {
  slices: CategorySlice[];
  selected: string | null;
  onSelect: (name: string | null) => void;
  onOpen?: (slice: CategorySlice) => void;
};

export function CategoryLegend({ slices, selected, onSelect, onOpen }: Props) {
  return (
    <View>
      {slices.map((slice, index) => {
        const style = categoryStyle(slice.name);
        const on = slice.name === selected;
        const name = categoryLabel(slice.name);
        return (
          <View key={slice.name} style={[styles.row, index > 0 && styles.divider]}>
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ selected: on }}
              accessibilityLabel={`${name}, ${formatMoney(slice.amount)}, ${percent(slice.share)}`}
              onPress={() => onSelect(on ? null : slice.name)}
              style={styles.main}
            >
              <IconTile icon={{ ios: style.symbol, android: style.material }} tone={style} size={32} />
              <Text style={[styles.name, on && { fontFamily: fonts.semibold }]} numberOfLines={1}>
                {name}
              </Text>
              <Text variant="amount" tabular>
                {formatMoney(slice.amount)}
              </Text>
              <Text variant="caption" color={colors.muted} tabular style={styles.pct}>
                {percent(slice.share)}
              </Text>
            </Pressable>
            {onOpen && slice.categoryId != null ? (
              <Pressable accessibilityRole="button" accessibilityLabel={`Ver movimientos de ${name}`} onPress={() => onOpen(slice)} style={styles.open}>
                <Icon name={icons.chevron} size={18} color={colors.muted} />
              </Pressable>
            ) : null}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  main: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: spacing.md, minHeight: 52, paddingVertical: 6 },
  divider: { borderTopWidth: StyleSheet.hairlineWidth * 2, borderTopColor: colors.line },
  name: { flex: 1, minWidth: 0 },
  pct: { width: 40, textAlign: 'right', fontSize: typography.caption.fontSize },
  open: { width: 44, height: 44, alignItems: 'flex-end', justifyContent: 'center' },
});
