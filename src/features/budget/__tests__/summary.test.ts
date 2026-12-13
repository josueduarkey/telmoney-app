import type { FixedPayment, IncomeSource } from '@/core/api/types';

import { periodSummary } from '../summary';

const fixed = (overrides: Partial<FixedPayment>) => ({ id: 1, nombre: 'Netflix', monto: 10, pagado_mes: false, proximo: '2026-12-14', ...overrides }) as FixedPayment;
const income = (overrides: Partial<IncomeSource>) =>
  ({ id: 1, nombre: 'Salario', monto: 325.5, activa: true, proximo: { fecha: '2026-12-15', monto: 325.5, estado: 'esperado' }, ...overrides }) as IncomeSource;

describe('periodSummary', () => {
  it('subtracts spent and pending fixed payments from the period income', () => {
    const summary = periodSummary(
      {
        incomes: [income({}), income({ id: 2, activa: false })],
        fixed: [fixed({}), fixed({ id: 2, pagado_mes: true }), fixed({ id: 3, proximo: '2026-12-20' })],
        spent: 100,
      },
      new Date(2026, 11, 12),
    );
    expect(summary.income).toBe(325.5);
    expect(summary.pendingTotal).toBe(10);
    expect(summary.free).toBe(215.5);
  });
});
