import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { categoryLabel, categoryStyle, colors, Donut, IconTile, Money, Segmented, spacing, Text, typography } from '@/design';
import { spendingByCategory, useMovementsInRange } from '@/features/movements';
import { monthName, periodRange, quincena, type SpendingPeriod } from '@/lib/dates';
import { formatMoney } from '@/lib/money';

const periods: { value: SpendingPeriod; label: string }[] = [
  { value: 'day', label: 'Hoy' },
  { value: 'quincena', label: 'Quincena' },
  { value: 'month', label: 'Mes' },
];

const LEGEND_SIZE = 4;

function periodCaption(period: SpendingPeriod, total: number, today = new Date()) {
  if (period === 'day') return total ? 'gastados hoy' : 'aún no gastas hoy';
  if (period === 'month') return `gastados en ${monthName(today.getMonth())}`;
  const { start, end } = quincena(today);
  return `gastados del ${start.getDate()} al ${end.getDate()}`;
}

const percent = (share: number) => `${Math.round(share * 100)}%`;

export function SpendingOverview() {
  const [period, setPeriod] = useState<SpendingPeriod>('quincena');
  const [selected, setSelected] = useState<string | null>(null);
  const range = periodRange(period);
  const movements = useMovementsInRange(range.from, range.to);
  const spending = spendingByCategory(movements.data ?? []);
  const current = spending.slices.find((slice) => slice.name === selected);

  const changePeriod = (value: SpendingPeriod) => {
    setPeriod(value);
    setSelected(null);
  };

  return (
    <View style={{ gap: spacing.lg }}>
      <Text variant="heading" accessibilityRole="header">
        En qué gastaste
      </Text>
      <Segmented options={periods} value={period} onChange={changePeriod} accessibilityLabel="Periodo" />
      <View style={styles.donut}>
        <Donut
          slices={spending.slices.map((slice) => ({ key: slice.name, value: slice.amount, color: categoryStyle(slice.name).solid }))}
          selected={selected}
        >
          <Money amount={current?.amount ?? spending.total} variant="title" />
          <Text variant="caption" color={colors.muted} align="center">
            {current ? `${percent(current.share)} · ${categoryLabel(current.name)}` : periodCaption(period, spending.total)}
          </Text>
        </Donut>
      </View>
      {spending.slices.length ? (
        <View>
          {spending.slices.slice(0, LEGEND_SIZE).map((slice, index) => {
            const style = categoryStyle(slice.name);
            const on = slice.name === selected;
            const name = categoryLabel(slice.name);
            return (
              <Pressable
                key={slice.name}
                accessibilityRole="button"
                accessibilityState={{ selected: on }}
                accessibilityLabel={`${name}, ${formatMoney(slice.amount)}, ${percent(slice.share)}`}
                onPress={() => setSelected(on ? null : slice.name)}
                style={[styles.legendRow, index > 0 && styles.divider]}
              >
                <IconTile icon={{ ios: style.symbol, android: style.material }} tone={style} size={32} />
                <Text style={[styles.legendName, on && { fontFamily: 'Inter_600SemiBold' }]} numberOfLines={1}>
                  {name}
                </Text>
                <Text variant="amount" tabular>
                  {formatMoney(slice.amount)}
                </Text>
                <Text variant="caption" color={colors.muted} tabular style={styles.pct}>
                  {percent(slice.share)}
                </Text>
              </Pressable>
            );
          })}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  donut: { alignSelf: 'center' },
  legendRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, minHeight: 48, paddingVertical: 6 },
  divider: { borderTopWidth: StyleSheet.hairlineWidth * 2, borderTopColor: colors.line },
  legendName: { flex: 1, minWidth: 0 },
  pct: { width: 40, textAlign: 'right', fontSize: typography.caption.fontSize },
});
