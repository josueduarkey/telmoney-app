import { activeCount, ALL_MONTHS, monthOptions, toQuery } from '../filters';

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
    expect(toQuery({ month: '2025-12', search: '' }, today)).toMatchObject({ from: '2025-12-01', to: '2025-12-05' });
  });

  it('covers a whole past month', () => {
    expect(toQuery({ month: '2025-11', search: ' uber ', accountId: 3 }, today)).toEqual({
      from: '2025-11-01',
      to: '2025-11-30',
      type: undefined,
      categoryId: undefined,
      accountId: 3,
      search: 'uber',
    });
  });

  it('has no dates for all time', () => {
    expect(toQuery({ month: ALL_MONTHS, search: '' }, today)).not.toHaveProperty('from');
  });
});

describe('activeCount', () => {
  it('counts type, category and account only', () => {
    expect(activeCount({ month: '2025-12', search: 'x' })).toBe(0);
    expect(activeCount({ month: '2025-12', search: '', type: 'expense', categoryId: 2 })).toBe(2);
  });
});
