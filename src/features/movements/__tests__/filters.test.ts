import type { Movement } from '@/core/api/types';

import { activeCount, ALL_MONTHS, monthOptions, needsWholePeriod, refine, toQuery } from '../filters';

const today = new Date(2025, 11, 5, 18);

describe('monthOptions', () => {
  it('lists the last three months and all time', () => {
    expect(monthOptions(today)).toEqual([
      { value: '2025-12', label: 'Diciembre' },
      { value: '2025-11', label: 'Noviembre' },
      { value: '2025-10', label: 'Octubre' },
      { value: ALL_MONTHS, label: 'Todo' },
    ]);
  });

  it('crosses into the previous year', () => {
    expect(monthOptions(new Date(2026, 0, 10)).map((option) => option.value)).toEqual(['2026-01', '2025-12', '2025-11', ALL_MONTHS]);
  });
});

describe('toQuery', () => {
  it('limits the current month to today', () => {
    expect(toQuery({ month: '2025-12', search: '', order: 'recent' }, today)).toMatchObject({ from: '2025-12-01', to: '2025-12-05' });
  });

  it('covers a whole past month', () => {
    expect(toQuery({ month: '2025-11', search: ' uber ', order: 'recent', accountId: 3 }, today)).toEqual({
      from: '2025-11-01',
      to: '2025-11-30',
      type: undefined,
      categoryId: undefined,
      accountId: 3,
      search: 'uber',
    });
  });

  it('has no dates for all time', () => {
    expect(toQuery({ month: ALL_MONTHS, search: '', order: 'recent' }, today)).not.toHaveProperty('from');
  });
});

describe('activeCount', () => {
  it('counts the amount and a sort other than recent', () => {
    expect(activeCount({ month: '2025-12', search: '', order: 'highest', amount: 'under5' })).toBe(2);
  });

  it('counts type, category and account', () => {
    expect(activeCount({ month: '2025-12', search: 'x', order: 'recent' })).toBe(0);
    expect(activeCount({ month: '2025-12', search: '', order: 'recent', type: 'expense', categoryId: 2 })).toBe(2);
  });
});

describe('refine', () => {
  const movement = (id: number, monto: number) => ({ id, monto }) as Movement;
  const list = [movement(1, 3), movement(2, 25), movement(3, 12), movement(4, 5)];

  it('keeps the amounts in range', () => {
    expect(refine(list, { month: ALL_MONTHS, search: '', order: 'recent', amount: '5to20' }).map((m) => m.id)).toEqual([3, 4]);
    expect(refine(list, { month: ALL_MONTHS, search: '', order: 'recent', amount: 'under5' }).map((m) => m.id)).toEqual([1]);
  });

  it('sorts by amount both ways', () => {
    expect(refine(list, { month: ALL_MONTHS, search: '', order: 'highest' }).map((m) => m.id)).toEqual([2, 3, 4, 1]);
    expect(refine(list, { month: ALL_MONTHS, search: '', order: 'lowest' }).map((m) => m.id)).toEqual([1, 4, 3, 2]);
  });

  it('needs the whole period only for amount or sort', () => {
    expect(needsWholePeriod({ month: ALL_MONTHS, search: '', order: 'recent' })).toBe(false);
    expect(needsWholePeriod({ month: ALL_MONTHS, search: '', order: 'lowest' })).toBe(true);
  });
});
