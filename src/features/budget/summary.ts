import type { FixedPayment, IncomeSource } from '@/core/api/types';
import { parseISODate, quincena } from '@/lib/dates';

const within = (value: string | null | undefined, start: Date, end: Date) => {
  if (!value) return false;
  const date = parseISODate(value);
  return date >= start && date <= end;
};

export function periodSummary(
  { fixed, incomes, spent }: { fixed: FixedPayment[]; incomes: IncomeSource[]; spent: number },
  today = new Date(),
) {
  const period = quincena(today);
  const income = incomes
    .filter((i) => i.activa && within(i.proximo?.fecha, period.start, period.end))
    .reduce((sum, i) => sum + (i.proximo?.monto ?? i.monto ?? 0), 0);
  const pending = fixed.filter((f) => !f.pagado_mes && within(f.proximo, today, period.end));
  const pendingTotal = pending.reduce((sum, f) => sum + (f.monto ?? 0), 0);
  return { period, income, spent, pending, pendingTotal, free: income - spent - pendingTotal };
}

export type PeriodSummary = ReturnType<typeof periodSummary>;
