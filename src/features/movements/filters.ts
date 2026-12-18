import { useSyncExternalStore } from 'react';

import type { Movement, MovementType } from '@/core/api/types';
import { monthName, toISODate } from '@/lib/dates';

import type { MovementFilters } from './api';

export type MonthKey = string;

export const ALL_MONTHS: MonthKey = 'all';

export const typeLabels: Record<MovementType, string> = { expense: 'Gastos', income: 'Ingresos', transfer: 'Transferencias' };

export type AmountRange = 'under5' | '5to20' | 'over20';

export type FeedOrder = 'recent' | 'highest' | 'lowest';

export const amountLabels: Record<AmountRange, string> = { under5: 'Menos de $5', '5to20': '$5 a $20', over20: 'Más de $20' };

export const orderLabels: Record<FeedOrder, string> = { recent: 'Más recientes', highest: 'Mayor monto', lowest: 'Menor monto' };

export type FeedFilters = {
  month: MonthKey;
  type?: MovementType;
  categoryId?: number;
  accountId?: number;
  amount?: AmountRange;
  order: FeedOrder;
  search: string;
};

const inRange = (amount: number, range: AmountRange) => (range === 'under5' ? amount < 5 : range === 'over20' ? amount > 20 : amount >= 5 && amount <= 20);

/** The API filters by month, type, category and account; amount and order happen here, over the whole period. */
export const needsWholePeriod = (filters: FeedFilters) => filters.amount != null || filters.order !== 'recent';

export function refine(movements: Movement[], filters: FeedFilters) {
  const { amount, order } = filters;
  const kept = amount ? movements.filter((movement) => inRange(Math.abs(movement.monto ?? 0), amount)) : movements;
  if (order === 'recent') return kept;
  const size = (movement: Movement) => Math.abs(movement.monto ?? 0);
  return [...kept].sort((a, b) => (order === 'highest' ? size(b) - size(a) : size(a) - size(b)));
}

export const monthKey = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;

export function monthOptions(today = new Date(), count = 3): { value: MonthKey; label: string }[] {
  const months = Array.from({ length: count }, (_, back) => {
    const date = new Date(today.getFullYear(), today.getMonth() - back, 1);
    const name = monthName(date.getMonth());
    return { value: monthKey(date), label: name.charAt(0).toUpperCase() + name.slice(1) };
  });
  return [...months, { value: ALL_MONTHS, label: 'Todo' }];
}

export function toQuery(filters: FeedFilters, today = new Date()): MovementFilters {
  const query: MovementFilters = {
    type: filters.type,
    categoryId: filters.categoryId,
    accountId: filters.accountId,
    search: filters.search.trim() || undefined,
  };
  if (filters.month === ALL_MONTHS) return query;
  const [year, month] = filters.month.split('-').map(Number);
  const start = new Date(year, month - 1, 1);
  const end = new Date(year, month, 0);
  return { ...query, from: toISODate(start), to: toISODate(end < today ? end : today) };
}

export const activeCount = (filters: FeedFilters) =>
  [filters.type, filters.categoryId, filters.accountId, filters.amount].filter((value) => value != null).length + (filters.order === 'recent' ? 0 : 1);

export const defaultFilters = (today = new Date()): FeedFilters => ({ month: monthKey(today), order: 'recent', search: '' });

let current = defaultFilters();
const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export function updateFeedFilters(changes: Partial<FeedFilters>) {
  current = { ...current, ...changes };
  listeners.forEach((listener) => listener());
}

export function clearFeedFilters() {
  updateFeedFilters({ type: undefined, categoryId: undefined, accountId: undefined, amount: undefined, order: 'recent' });
}

export function useFeedFilters() {
  return useSyncExternalStore(subscribe, () => current, () => current);
}
