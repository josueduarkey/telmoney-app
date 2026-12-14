import { useSyncExternalStore } from 'react';

import type { MovementType } from '@/core/api/types';
import { monthName, toISODate } from '@/lib/dates';

import type { MovementFilters } from './api';

export type MonthKey = string;

export const ALL_MONTHS: MonthKey = 'all';

export const typeLabels: Record<MovementType, string> = { expense: 'Gastos', income: 'Ingresos', transfer: 'Transferencias' };

export type FeedFilters = {
  month: MonthKey;
  type?: MovementType;
  categoryId?: number;
  accountId?: number;
  search: string;
};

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
  [filters.type, filters.categoryId, filters.accountId].filter((value) => value != null).length;

export const defaultFilters = (today = new Date()): FeedFilters => ({ month: monthKey(today), search: '' });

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
  updateFeedFilters({ type: undefined, categoryId: undefined, accountId: undefined });
}

export function useFeedFilters() {
  return useSyncExternalStore(subscribe, () => current, () => current);
}
