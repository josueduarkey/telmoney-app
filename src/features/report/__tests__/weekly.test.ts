import type { Summary } from '../types';
import { weeklyReport } from '../weekly';

const days = (totals: number[]) => totals.map((total, i) => ({ dia: `2026-12-${String(i + 1).padStart(2, '0')}`, total }));
const summary = (totals: number[], categories: Summary['por_categoria'] = []): Summary => ({
  gastado: totals.reduce((a, b) => a + b, 0),
  ingresos: 0,
  por_dia: days(totals),
  por_categoria: categories,
});

describe('weeklyReport', () => {
  it('compares the last 7 days with the 7 before', () => {
    const report = weeklyReport(summary([10, 10, 10, 10, 10, 0, 0, 20, 10, 10, 10, 10, 0, 15]), summary([]));
    expect(report.spent).toBe(75);
    expect(report.previous).toBe(50);
    expect(report.change).toBeCloseTo(0.5);
    expect(report.days).toHaveLength(7);
  });

  it('has no change without a previous week', () => {
    expect(weeklyReport(summary([0, 0, 0, 0, 0, 0, 0, 5, 0, 0, 0, 0, 0, 0]), summary([])).change).toBeNull();
  });

  it('turns categories into shares', () => {
    const report = weeklyReport(summary([]), summary([], [{ nombre: 'Súper', emoji: null, total: 30, n: 2 }, { nombre: 'Ocio', emoji: null, total: 10, n: 1 }]));
    expect(report.slices.map((s) => s.share)).toEqual([0.75, 0.25]);
  });
});
