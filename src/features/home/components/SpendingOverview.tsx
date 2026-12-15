import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { errorMessage } from '@/core/api/errors';
import { colors, ErrorState, fonts, Icon, icons, Segmented, Skeleton, spacing, Text } from '@/design';
import type { SpendingPeriod } from '@/lib/dates';

import { spendingPeriods, useSpending } from '../useSpending';
import { CategoryLegend } from './CategoryLegend';
import { DonutBones } from './HomeSkeleton';
import { SpendingDonut } from './SpendingDonut';

const LEGEND_SIZE = 4;

export function SpendingOverview() {
  const [period, setPeriod] = useState<SpendingPeriod>('day');
  const [selected, setSelected] = useState<string | null>(null);
  const { movements, spending } = useSpending(period);

  const changePeriod = (value: SpendingPeriod) => {
    setPeriod(value);
    setSelected(null);
  };

  return (
    <View style={{ gap: spacing.lg }}>
      <Text variant="heading" accessibilityRole="header">
        En qué gastaste
      </Text>
      <Segmented options={spendingPeriods} value={period} onChange={changePeriod} accessibilityLabel="Periodo" />
      {movements.data ? (
        <View style={styles.donut}>
          <SpendingDonut period={period} spending={spending} selected={selected} />
        </View>
      ) : movements.error ? (
        <ErrorState message={errorMessage(movements.error)} onRetry={movements.refetch} />
      ) : (
        <Skeleton style={styles.donut}>
          <DonutBones />
        </Skeleton>
      )}
      {spending.slices.length ? (
        <View>
          <CategoryLegend slices={spending.slices.slice(0, LEGEND_SIZE)} selected={selected} onSelect={setSelected} />
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push({ pathname: '/inicio/analisis', params: { periodo: period } })}
            style={styles.seeAll}
          >
            <Text variant="callout" style={{ fontFamily: fonts.semibold }}>
              Ver todas las categorías
            </Text>
            <Icon name={icons.chevron} size={18} color={colors.muted} />
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  donut: { alignSelf: 'center' },
  seeAll: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: StyleSheet.hairlineWidth * 2,
    borderTopColor: colors.line,
  },
});
