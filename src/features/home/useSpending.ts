import { router } from 'expo-router';

import { monthKey, spendingByCategory, updateFeedFilters, useMovementsInRange, type CategorySlice } from '@/features/movements';
import { monthName, periodRange, quincena, rangeLabel, type SpendingPeriod } from '@/lib/dates';

export type DateRange = { from: string; to: string };

export const spendingPeriods: { value: SpendingPeriod; label: string }[] = [
  { value: 'day', label: 'Hoy' },
  { value: 'quincena', label: 'Quincena' },
  { value: 'month', label: 'Mes' },
];

export const isSpendingPeriod = (value: unknown): value is SpendingPeriod => spendingPeriods.some((period) => period.value === value);

export function periodCaption(period: SpendingPeriod, total: number, today = new Date()) {
  if (period === 'day') return total ? 'gastados hoy' : 'aún no gastas hoy';
  if (period === 'month') return `gastados en ${monthName(today.getMonth())}`;
  const { start, end } = quincena(today);
  return `gastados del ${start.getDate()} al ${end.getDate()}`;
}

export const percent = (share: number) => `${Math.round(share * 100)}%`;

export const rangeCaption = (range: DateRange) => `gastados ${rangeLabel(range.from, range.to)}`;

/** The spending of a period, or of the days someone picked when `custom` is given. */
export function useSpending(period: SpendingPeriod, custom?: DateRange) {
  const range = custom ?? periodRange(period);
  const movements = useMovementsInRange(range.from, range.to);
  return { range, movements, spending: spendingByCategory(movements.data ?? []) };
}

export function openCategoryMovements(slice: CategorySlice) {
  updateFeedFilters({ month: monthKey(new Date()), type: undefined, accountId: undefined, categoryId: slice.categoryId ?? undefined, search: '' });
  router.navigate('/movimientos');
}
