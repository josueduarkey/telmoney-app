import { planOptions, usageRows } from '../plans';

describe('planOptions', () => {
  it('groups the monthly and yearly price of each tier', () => {
    const options = planOptions([
      { plan: 'gratis', nombre: 'Telmoney Free', monto: 0, periodo: 'mes' },
      { plan: 'starter_mensual', nombre: 'Telmoney Plus mensual', monto: 4.99, periodo: 'mes' },
      { plan: 'starter_anual', nombre: 'Telmoney Plus anual', monto: 49.9, periodo: 'año' },
    ]);
    expect(options.map(({ tier, monthly, yearly }) => ({ tier, monthly, yearly }))).toEqual([
      { tier: 'gratis', monthly: 0, yearly: null },
      { tier: 'starter', monthly: 4.99, yearly: 49.9 },
    ]);
  });
});

describe('usageRows', () => {
  it('shows the limit of the plan, or that there is none', () => {
    expect(
      usageRows({
        recordatorios: { usados: 3, tope: 5 },
        metas: { usados: 1, tope: 3 },
        cuentas: { usados: 2, tope: 5 },
        deudas: { usados: 4, tope: null },
      }),
    ).toEqual([
      ['Recordatorios', '3 de 5'],
      ['Metas', '1 de 3'],
      ['Cuentas', '2 de 5'],
      ['Deudas', '4 · sin límite'],
    ]);
  });
});
