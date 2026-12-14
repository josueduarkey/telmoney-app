import { entryError, entryHint } from '../hint';

describe('entryHint', () => {
  it('describes an expense once there is an amount', () => {
    expect(entryHint({ type: 'expense', amount: 0, category: 'Comida fuera' })).toBe('');
    expect(entryHint({ type: 'expense', amount: 4.5, category: 'Comida fuera' })).toBe('Gasto en comida fuera');
    expect(entryHint({ type: 'expense', amount: 4.5 })).toBe('Gasto en otros');
  });

  it('names the account for income', () => {
    expect(entryHint({ type: 'income', amount: 300, category: 'Salario', account: 'Agrícola' })).toBe('Ingreso: salario a Agrícola');
  });

  it('reminds that transfers move no money', () => {
    expect(entryHint({ type: 'transfer', amount: 0, account: 'Agrícola', toAccount: 'Efectivo' })).toBe('De Agrícola a Efectivo · Telmoney no mueve dinero');
  });
});

describe('entryError', () => {
  it('asks for an amount and both transfer accounts', () => {
    expect(entryError({ type: 'expense', amount: 0 })).toBe('Escribe un monto mayor a $0.');
    expect(entryError({ type: 'transfer', amount: 5, account: 'Agrícola' })).toBe('Elige las dos cuentas.');
    expect(entryError({ type: 'expense', amount: 5 })).toBeNull();
  });
});
