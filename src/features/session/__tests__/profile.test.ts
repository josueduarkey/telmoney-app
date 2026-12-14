import { incomeSetting, payDatesLabel, planSummary } from '../profile';

describe('planSummary', () => {
  const today = new Date(2026, 11, 13);

  it('counts the days left in a trial', () => {
    expect(planSummary({ estado: 'prueba', nivel: 'gratis', plan: null, prueba_hasta: '2026-12-15', pagado_hasta: null }, today)).toEqual({
      pill: 'Prueba',
      detail: 'Prueba · quedan 2 días',
    });
  });

  it('prefers a paid plan over the trial date', () => {
    expect(planSummary({ estado: 'activo', nivel: 'pro', plan: 'pro', prueba_hasta: '2026-12-01', pagado_hasta: '2026-12-13' }, today)).toEqual({
      pill: 'Pro',
      detail: 'Vence hoy',
    });
  });
});

describe('payDatesLabel', () => {
  it('uses the default fortnight when no days are set', () => {
    expect(payDatesLabel({ frecuencia: 'quincenal', dias: [] })).toBe('15 y fin de mes');
  });

  it('writes the saved days', () => {
    expect(payDatesLabel({ frecuencia: 'quincenal', dias: [15, 31] })).toBe('15 y fin de mes');
  });
});

describe('incomeSetting', () => {
  it('shows the fortnight amount when the income is quincenal', () => {
    expect(incomeSetting({ frecuencia: 'quincenal', monto: 325.5, mensual: 651 })).toEqual({
      label: 'Ingreso por quincena',
      amount: 325.5,
    });
  });

  it('does not split a monthly figure into a fortnight', () => {
    expect(incomeSetting({ frecuencia: 'mensual', monto: null, mensual: 800 })).toEqual({
      label: 'Ingreso al mes',
      amount: 800,
    });
  });
});
