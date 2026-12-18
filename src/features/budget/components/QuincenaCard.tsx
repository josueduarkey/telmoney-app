import { StyleSheet, View } from 'react-native';

import { colors, fonts, Money, radii, spacing, StatChip, Text } from '@/design';
import { formatMoney } from '@/lib/money';

import type { PeriodSummary } from '../summary';
import { daysLeftLabel, dueSentence, incomeNote, quincenaTitle, remainingLabel, shareWidths } from '../subscriptions';

export function QuincenaCard({ summary }: { summary: PeriodSummary }) {
  const widths = shareWidths(summary.spent, summary.pendingTotal, summary.income);
  const over = summary.free < 0;
  return (
    <View accessibilityLabel="Tu quincena" style={styles.card}>
      <View style={styles.top}>
        <Text variant="overline" color={colors.inkSoft} style={styles.kicker}>
          {quincenaTitle(summary.period.start, summary.period.end)}
        </Text>
        <Text variant="footnote" color={colors.brandDark} style={styles.days}>
          {daysLeftLabel(summary.period.daysLeft)}
        </Text>
      </View>
      <View style={styles.amount}>
        <Text variant="callout" color={colors.inkSoft}>
          {remainingLabel(summary.free)}
        </Text>
        <Money amount={Math.abs(summary.free)} color={over ? colors.danger : colors.ink} />
      </View>
      <View
        accessible
        accessibilityRole="image"
        accessibilityLabel={`Gastado ${formatMoney(summary.spent)} y por cobrar ${formatMoney(summary.pendingTotal)} sobre tu ingreso`}
        style={styles.track}
      >
        {widths.spent > 0 ? <View style={[styles.spent, { flex: widths.spent, marginRight: widths.due > 0 ? 2 : 0 }]} /> : null}
        {widths.due > 0 ? <View style={[styles.due, { flex: widths.due }]} /> : null}
        <View style={{ flex: Math.max(0.0001, 1 - widths.spent - widths.due) }} />
      </View>
      <View style={styles.stats}>
        <StatChip label="Ingresos" amount={summary.income} dot={colors.brand} />
        <StatChip label="Gastado" amount={summary.spent} dot={colors.ink} />
        <StatChip label="Por cobrar" amount={summary.pendingTotal} dot={colors.accent} />
      </View>
      <Text variant="footnote" color={colors.muted}>
        {`${dueSentence(summary.pending.length, summary.period.end.getDate())} ${incomeNote(summary.income)}`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 14,
    padding: spacing.xl,
    borderRadius: radii.xl,
    backgroundColor: colors.brandTint,
    borderWidth: 1,
    borderColor: colors.line,
  },
  top: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', gap: spacing.sm },
  kicker: { flex: 1 },
  days: { fontFamily: fonts.semibold },
  amount: { gap: spacing.xxs },
  track: { flexDirection: 'row', height: 10, borderRadius: radii.pill, overflow: 'hidden', backgroundColor: colors.surface },
  spent: { backgroundColor: colors.ink },
  due: { backgroundColor: colors.accent },
  stats: { flexDirection: 'row', gap: spacing.sm },
});
