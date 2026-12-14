import type { Movement } from '@/core/api/types';
import { dayLabel, toISODate } from '@/lib/dates';

export type DaySection = { key: string; title: string; total: number; data: Movement[] };

export const isExpense = (m: Movement) => m.tipo === 'expense';
export const isIncome = (m: Movement) => m.tipo === 'income';

export function signedAmount(m: Movement) {
  const amount = m.monto ?? 0;
  if (isIncome(m)) return amount;
  if (isExpense(m)) return -amount;
  return 0;
}

export function groupByDay(movements: Movement[], today = new Date()): DaySection[] {
  const sections = new Map<string, DaySection>();
  for (const movement of movements) {
    const key = movement.fecha.slice(0, 10);
    const section = sections.get(key) ?? { key, title: dayLabel(key, today), total: 0, data: [] };
    section.total += signedAmount(movement);
    section.data.push(movement);
    sections.set(key, section);
  }
  return [...sections.values()];
}

export type CategorySlice = { name: string; categoryId?: number | null; amount: number; share: number };

export function spendingByCategory(movements: Movement[]): { total: number; slices: CategorySlice[] } {
  const totals = new Map<string, { categoryId: number | null; amount: number }>();
  for (const movement of movements.filter(isExpense)) {
    const name = movement.categoria ?? 'Otros';
    const entry = totals.get(name) ?? { categoryId: movement.id_categoria, amount: 0 };
    entry.amount += movement.monto ?? 0;
    totals.set(name, entry);
  }
  const total = [...totals.values()].reduce((sum, entry) => sum + entry.amount, 0);
  const slices = [...totals.entries()]
    .map(([name, entry]) => ({ name, categoryId: entry.categoryId, amount: entry.amount, share: total ? entry.amount / total : 0 }))
    .sort((a, b) => b.amount - a.amount);
  return { total, slices };
}

export function dailySpending(movements: Movement[], from: Date, to: Date) {
  const totals = new Map<string, number>();
  for (const movement of movements.filter(isExpense)) {
    const key = movement.fecha.slice(0, 10);
    totals.set(key, (totals.get(key) ?? 0) + (movement.monto ?? 0));
  }
  const days: { day: string; total: number }[] = [];
  for (let date = new Date(from); date <= to; date.setDate(date.getDate() + 1)) {
    const day = toISODate(date);
    days.push({ day, total: totals.get(day) ?? 0 });
  }
  return days;
}

export function periodTotal(movements: Movement[]) {
  const spent = movements.filter(isExpense).reduce((sum, m) => sum + (m.monto ?? 0), 0);
  const earned = movements.filter(isIncome).reduce((sum, m) => sum + (m.monto ?? 0), 0);
  return !spent && earned ? earned : -spent;
}
