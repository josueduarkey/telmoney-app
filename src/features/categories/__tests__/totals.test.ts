import { movementCountLabel, totalsByCategory } from '../totals';

describe('totalsByCategory', () => {
  it('sums one type and ignores the other', () => {
    const totals = totalsByCategory(
      [
        { tipo: 'expense', id_categoria: 2, monto: 10 },
        { tipo: 'expense', id_categoria: 2, monto: 5.5 },
        { tipo: 'income', id_categoria: 2, monto: 100 },
        { tipo: 'expense', id_categoria: null, monto: 4 },
      ],
      'expense',
    );
    expect(totals.get(2)).toEqual({ amount: 15.5, count: 2 });
    expect(totals.has(0)).toBe(false);
  });
});

describe('movementCountLabel', () => {
  it('agrees in number', () => {
    expect(movementCountLabel(1)).toBe('1 movimiento');
    expect(movementCountLabel(3)).toBe('3 movimientos');
  });
});
