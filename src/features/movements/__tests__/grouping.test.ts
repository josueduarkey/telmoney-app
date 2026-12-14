import type { Movement } from '@/core/api/types';

import { dailySpending, groupByDay, periodTotal, signedAmount, spendingByCategory } from '../grouping';

const movement = (overrides: Partial<Movement>): Movement => ({
  id: 1,
  fecha: '2026-12-12T10:00:00',
  tipo: 'expense',
  monto: 10,
  categoria: 'Súper',
  id_categoria: 1,
  emoji: null,
  cuenta: 'Banco',
  id_cuenta: 1,
  a_cuenta: null,
  id_a_cuenta: null,
  descripcion: null,
  ...overrides,
});

describe('grouping', () => {
  it('signs amounts by type', () => {
    expect(signedAmount(movement({ tipo: 'expense' }))).toBe(-10);
    expect(signedAmount(movement({ tipo: 'income' }))).toBe(10);
    expect(signedAmount(movement({ tipo: 'transfer' }))).toBe(0);
  });

  it('groups by day keeping order and net totals', () => {
    const sections = groupByDay(
      [movement({ id: 1 }), movement({ id: 2, tipo: 'income', monto: 25 }), movement({ id: 3, fecha: '2026-12-11' })],
      new Date(2026, 11, 12),
    );
    expect(sections.map((s) => s.key)).toEqual(['2026-12-12', '2026-12-11']);
    expect(sections[0].total).toBe(15);
    expect(sections[1].title).toBe('Ayer · viernes 11');
  });

  it('adds spending by category, biggest first', () => {
    const { total, slices } = spendingByCategory([
      movement({ categoria: 'Súper', monto: 30 }),
      movement({ categoria: 'Transporte', monto: 10 }),
      movement({ categoria: 'Súper', monto: 20 }),
      movement({ tipo: 'income', categoria: 'Salario', monto: 500 }),
    ]);
    expect(total).toBe(60);
    expect(slices[0]).toMatchObject({ name: 'Súper', amount: 50, share: 50 / 60 });
    expect(slices).toHaveLength(2);
  });
});

describe('periodTotal', () => {
  it('shows spending, or income when nothing was spent', () => {
    expect(periodTotal([movement({ tipo: 'expense', monto: 5 }), movement({ tipo: 'income', monto: 50 })])).toBe(-5);
    expect(periodTotal([movement({ tipo: 'income', monto: 50 })])).toBe(50);
    expect(periodTotal([])).toBe(-0);
  });
});

describe('dailySpending', () => {
  it('fills every day of the range with what was spent', () => {
    const days = dailySpending(
      [
        movement({ tipo: 'expense', monto: 4, fecha: '2025-12-02T10:00:00' }),
        movement({ tipo: 'expense', monto: 1, fecha: '2025-12-02T18:00:00' }),
        movement({ tipo: 'income', monto: 90, fecha: '2025-12-03T09:00:00' }),
      ],
      new Date(2025, 11, 1),
      new Date(2025, 11, 3),
    );
    expect(days).toEqual([
      { day: '2025-12-01', total: 0 },
      { day: '2025-12-02', total: 5 },
      { day: '2025-12-03', total: 0 },
    ]);
  });
});
