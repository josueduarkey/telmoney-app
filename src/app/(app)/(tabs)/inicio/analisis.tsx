import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { errorMessage } from '@/core/api/errors';
import { colors, EmptyState, ErrorState, HeaderButton, icons, LoadingState, Screen, Segmented, spacing, Text } from '@/design';
import { CategoryLegend, DayBars, isSpendingPeriod, openCategoryMovements, SpendingDonut, spendingPeriods, useSpending } from '@/features/home';
import { dailySpending } from '@/features/movements';
import { quincena, shortDayLabel, toISODate, type SpendingPeriod } from '@/lib/dates';
import { formatMoney } from '@/lib/money';

export default function AnalysisScreen() {
  const params = useLocalSearchParams<{ periodo?: string }>();
  const [period, setPeriod] = useState<SpendingPeriod>(isSpendingPeriod(params.periodo) ? params.periodo : 'day');
  const [selected, setSelected] = useState<string | null>(null);
  const today = toISODate(new Date());
  const [day, setDay] = useState(today);
  const { movements, spending } = useSpending(period);

  const { start, end } = quincena();
  const days = dailySpending(movements.data ?? [], start, end);
  const dayTotal = days.find((entry) => entry.day === day)?.total ?? 0;
  const dayText = day > today ? `${shortDayLabel(day)} (aún no llega)` : `${shortDayLabel(day)}: ${formatMoney(dayTotal)}`;

  const changePeriod = (value: SpendingPeriod) => {
    setPeriod(value);
    setSelected(null);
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
        <Segmented options={spendingPeriods} value={period} onChange={changePeriod} accessibilityLabel="Periodo" />

        {movements.isPending ? (
          <LoadingState />
        ) : movements.error ? (
          <ErrorState message={errorMessage(movements.error)} onRetry={movements.refetch} />
        ) : (
          <>
            <View style={styles.donut}>
              <SpendingDonut period={period} spending={spending} selected={selected} size={240} thickness={24} />
            </View>
            {spending.slices.length ? (
              <CategoryLegend slices={spending.slices} selected={selected} onSelect={setSelected} onOpen={openCategoryMovements} />
            ) : (
              <EmptyState icon={icons.search} title="Sin gastos" message="Cuando anotes un gasto, aquí ves en qué se fue." />
            )}
            {period === 'quincena' ? (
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
  daysHeader: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', gap: spacing.sm },
});
