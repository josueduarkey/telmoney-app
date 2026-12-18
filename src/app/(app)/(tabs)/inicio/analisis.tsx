import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { errorMessage } from '@/core/api/errors';
import { colors, EmptyState, ErrorState, HeaderButton, icons, LoadingState, Screen, Segmented, spacing, Text } from '@/design';
import { DateChip } from '@/features/entry';
import { CategoryLegend, DayBars, isSpendingPeriod, openCategoryMovements, rangeCaption, SpendingDonut, spendingPeriods, useSpending, type DateRange } from '@/features/home';
import { dailySpending } from '@/features/movements';
import { parseISODate, quincena, shortDayLabel, toISODate, type SpendingPeriod } from '@/lib/dates';
import { formatMoney } from '@/lib/money';

type Choice = SpendingPeriod | 'range';

const choices: { value: Choice; label: string }[] = [...spendingPeriods, { value: 'range', label: 'Rango' }];

/** Bars by day stop making sense past two months of days. */
const MAX_BAR_DAYS = 62;

function firstOfMonth() {
  const today = new Date();
  return toISODate(new Date(today.getFullYear(), today.getMonth(), 1));
}

export default function AnalysisScreen() {
  const params = useLocalSearchParams<{ periodo?: string }>();
  const [choice, setChoice] = useState<Choice>(isSpendingPeriod(params.periodo) ? params.periodo : 'day');
  const [range, setRange] = useState<DateRange>(() => ({ from: firstOfMonth(), to: toISODate(new Date()) }));
  const custom = choice === 'range';
  const period: SpendingPeriod = custom ? 'month' : choice;
  const [selected, setSelected] = useState<string | null>(null);
  const today = toISODate(new Date());
  const [day, setDay] = useState(today);
  const { movements, spending } = useSpending(period, custom ? range : undefined);

  const bars = custom ? { start: parseISODate(range.from), end: parseISODate(range.to) } : quincena();
  const barDays = Math.round((bars.end.getTime() - bars.start.getTime()) / 86_400_000) + 1;
  const showBars = choice === 'quincena' || (custom && barDays <= MAX_BAR_DAYS);
  const days = showBars ? dailySpending(movements.data ?? [], bars.start, bars.end) : [];
  const dayTotal = days.find((entry) => entry.day === day)?.total ?? 0;
  const dayText = day > today ? `${shortDayLabel(day)} (aún no llega)` : `${shortDayLabel(day)}: ${formatMoney(dayTotal)}`;

  const changeChoice = (value: Choice) => {
    setChoice(value);
    setSelected(null);
    if (value === 'range') setDay(range.to);
    else setDay(today);
  };

  const changeRange = (next: DateRange) => {
    setRange(next);
    setSelected(null);
    setDay(next.to);
  };

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <Screen headerless contentContainerStyle={{ gap: spacing.xl }} refreshing={movements.isRefetching} onRefresh={movements.refetch}>
        <View style={styles.titleRow}>
          <HeaderButton icon={icons.back} label="Volver a Inicio" onPress={() => router.back()} />
          <Text variant="title" accessibilityRole="header">
            En qué gastaste
          </Text>
        </View>
        <Segmented options={choices} value={choice} onChange={changeChoice} accessibilityLabel="Periodo" />
        {custom ? (
          <View style={styles.range}>
            <View style={styles.rangeField}>
              <Text variant="footnote" color={colors.muted}>
                Desde
              </Text>
              <DateChip name="Desde" value={range.from} maximum={parseISODate(range.to)} onChange={(from) => changeRange({ ...range, from })} />
            </View>
            <View style={styles.rangeField}>
              <Text variant="footnote" color={colors.muted}>
                Hasta
              </Text>
              <DateChip
                name="Hasta"
                value={range.to}
                minimum={parseISODate(range.from)}
                onChange={(to) => changeRange({ ...range, to })}
              />
            </View>
          </View>
        ) : null}

        {movements.isPending ? (
          <LoadingState />
        ) : movements.error ? (
          <ErrorState message={errorMessage(movements.error)} onRetry={movements.refetch} />
        ) : (
          <>
            <View style={styles.donut}>
              <SpendingDonut
                period={period}
                caption={custom ? rangeCaption(range) : undefined}
                spending={spending}
                selected={selected}
                size={240}
                thickness={24}
              />
            </View>
            {spending.slices.length ? (
              <CategoryLegend slices={spending.slices} selected={selected} onSelect={setSelected} onOpen={openCategoryMovements} />
            ) : (
              <EmptyState icon={icons.search} title="Sin gastos" message="Cuando anotes un gasto, aquí ves en qué se fue." />
            )}
            {showBars ? (
              <View style={styles.days} accessibilityLabel="Por día">
                <View style={styles.daysHeader}>
                  <Text variant="heading" accessibilityRole="header">
                    Por día
                  </Text>
                  <Text variant="caption" color={colors.muted} tabular>
                    {dayText}
                  </Text>
                </View>
                <DayBars days={days} selected={day} onSelect={setDay} today={today} />
              </View>
            ) : null}
          </>
        )}
      </Screen>
    </>
  );
}

const styles = StyleSheet.create({
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, marginLeft: -spacing.md },
  donut: { alignSelf: 'center' },
  days: { gap: spacing.md, paddingTop: spacing.sm },
  range: { flexDirection: 'row', gap: spacing.md },
  rangeField: { flex: 1, gap: spacing.xs },
  daysHeader: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', gap: spacing.sm },
});
