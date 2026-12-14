import { simulatePurchase } from '../simulate';

const today = { dia: '2026-12-14', por_dia: 20, gastado: 5, queda: 15, proximo_ingreso: '2026-12-24', dias: 10, por_ingresos: 20 };
const until = 'hasta el 24 dic';
const cash = { name: 'Efectivo', balance: 500 };

describe('simulatePurchase', () => {
  it('fits in what is left for today', () => {
    expect(simulatePurchase({ price: 10, today, account: cash, until })).toEqual({
      verdict: 'fits',
      title: 'Te alcanza',
      detail: 'Hoy te quedarían $5.00 para gastar.',
    });
  });

  it('spreads over the days until the next income', () => {
    expect(simulatePurchase({ price: 95, today, account: cash, until })).toEqual({
      verdict: 'tight',
      title: 'Puedes, pero se sale de lo de hoy',
      detail: 'Lo que puedes gastar por día bajaría de $19.50 a $10.00 hasta el 24 dic.',
    });
  });

  it('does not fit before the next income', () => {
    expect(simulatePurchase({ price: 200, today, account: cash, until })).toEqual({
      verdict: 'short',
      title: 'Ahorita no te alcanza',
      detail: 'Te faltarían $5.00 hasta el 24 dic.',
    });
  });

  it('warns when the chosen account runs out even if there is money elsewhere', () => {
    expect(simulatePurchase({ price: 12, today, account: { name: 'Efectivo', balance: 8 }, until })).toEqual({
      verdict: 'short',
      title: 'No te alcanza con Efectivo',
      detail: 'Ahí te faltan $4.00.',
    });
  });

  it('does not ask a credit card for a balance', () => {
    expect(simulatePurchase({ price: 10, today, account: { name: 'Visa', balance: null }, until }).verdict).toBe('fits');
  });

  it('only looks at the account when the balances are unknown', () => {
    expect(simulatePurchase({ price: 100, today: null, account: cash, until })).toEqual({
      verdict: 'fits',
      title: 'Te alcanza',
      detail: 'En Efectivo te quedarían $400.00.',
    });
  });

  it('has nothing left to spend after going over today', () => {
    const over = { ...today, gastado: 30, queda: -10 };
    expect(simulatePurchase({ price: 1, today: over, account: cash, until }).verdict).toBe('tight');
  });
});
