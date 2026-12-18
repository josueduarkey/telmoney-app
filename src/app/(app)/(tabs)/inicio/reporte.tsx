import { View } from 'react-native';

import { errorMessage } from '@/core/api/errors';
import { Card, colors, ErrorState, LoadingState, Money, Screen, SectionHeader, spacing, Text } from '@/design';
import { CategoryBreakdown } from '@/features/movements';
import { DailyBars, useWeeklyReport } from '@/features/report';
import { useHasWhatsApp } from '@/features/session';
import { formatMoney } from '@/lib/money';

function changeLabel(change: number | null, previous: number) {
  if (change == null) return 'Es tu primera semana con gastos registrados.';
  const pct = Math.round(Math.abs(change) * 100);
  if (pct === 0) return `Igual que los 7 días anteriores (${formatMoney(previous)}).`;
  return `${pct}% ${change > 0 ? 'más' : 'menos'} que los 7 días anteriores (${formatMoney(previous)}).`;
}

export default function WeeklyReportScreen() {
  const { report, income, isPending, error, isRefetching, refetch } = useWeeklyReport();
  const whatsapp = useHasWhatsApp();

  if (isPending || error || !report) {
    return <Screen>{error ? <ErrorState message={errorMessage(error)} onRetry={refetch} /> : <LoadingState />}</Screen>;
  }

  return (
    <Screen refreshing={isRefetching} onRefresh={refetch}>
      <Card>
        <Text variant="overline" color={colors.muted}>
          GASTASTE EN 7 DÍAS
        </Text>
        <Money amount={report.spent} />
        <Text variant="callout" color={report.change != null && report.change > 0 ? colors.danger : colors.brandDark}>
          {changeLabel(report.change, report.previous)}
        </Text>
        <DailyBars days={report.days} />
      </Card>

      {income > 0 ? (
        <Card tone="brand" style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text variant="callout" color={colors.brandDark}>
            Te entraron
          </Text>
          <Text variant="amount" color={colors.brandDark} tabular>
            {formatMoney(income)}
          </Text>
        </Card>
      ) : null}

      <View style={{ gap: spacing.md }}>
        <SectionHeader title="En qué se fue" />
        {report.slices.length ? (
          <Card>
            <CategoryBreakdown slices={report.slices} />
          </Card>
        ) : (
          <Text variant="callout" color={colors.muted}>
            No registraste gastos esta semana.
          </Text>
        )}
      </View>

      {whatsapp ? (
        <Text variant="footnote" color={colors.faint} align="center">
          El bot también te manda este resumen por WhatsApp.
        </Text>
      ) : null}
    </Screen>
  );
}
