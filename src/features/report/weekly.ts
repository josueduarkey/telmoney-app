import type { CategorySlice } from '@/features/movements';

import type { Summary } from './types';

export type WeeklyReport = {
  days: { day: string; total: number }[];
  spent: number;
  previous: number;
  change: number | null;
  slices: CategorySlice[];
};

export function weeklyReport(twoWeeks: Summary, lastWeek: Summary): WeeklyReport {
  const days = twoWeeks.por_dia.slice(-7).map((d) => ({ day: d.dia, total: d.total }));
  const spent = days.reduce((sum, d) => sum + d.total, 0);
  const previous = twoWeeks.por_dia.slice(0, -7).reduce((sum, d) => sum + d.total, 0);
  const total = lastWeek.por_categoria.reduce((sum, c) => sum + c.total, 0);
  return {
    days,
    spent,
    previous,
    change: previous > 0 ? (spent - previous) / previous : null,
    slices: lastWeek.por_categoria.map((c) => ({ name: c.nombre, amount: c.total, share: total ? c.total / total : 0 })),
  };
}
