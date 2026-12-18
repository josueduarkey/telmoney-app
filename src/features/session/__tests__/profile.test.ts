import { ApiError } from '@/core/api/errors';

import { hasWhatsApp, incomeSetting, payDatesLabel, planSummary, startProfileBody, withoutRefusedField } from '../profile';
import type { LinkedProfile } from '../types';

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

describe('hasWhatsApp', () => {
  const profile = (whatsapp: string | null): LinkedProfile => ({
    vinculado: true,
    usuario: { nombre: null, whatsapp, zona: null, desde: null },
    plan: { estado: 'prueba', nivel: 'gratis', plan: null, prueba_hasta: null, pagado_hasta: null },
    hoy: null,
  });

  it('is false before the profile loads or exists', () => {
    expect(hasWhatsApp(undefined)).toBe(false);
    expect(hasWhatsApp({ vinculado: false })).toBe(false);
  });

  it('is false for a profile started in the app', () => {
    expect(hasWhatsApp(profile(null))).toBe(false);
  });

  it('is true once a number is connected', () => {
    expect(hasWhatsApp(profile('+50370000000'))).toBe(true);
  });
});

describe('startProfileBody', () => {
  it('sends the name and the time zone', () => {
    expect(startProfileBody('  Ana López ', 'America/El_Salvador')).toEqual({ nombre: 'Ana López', zona: 'America/El_Salvador' });
  });

  it('leaves out what is missing so the server uses its defaults', () => {
    expect(startProfileBody(null, undefined)).toEqual({});
    expect(startProfileBody('   ', '')).toEqual({});
  });

  it('cuts the name to the 60 characters the server takes', () => {
    expect(startProfileBody('a'.repeat(70), null).nombre).toHaveLength(60);
  });
});

describe('withoutRefusedField', () => {
  const body = { nombre: 'Ana', zona: 'Mars/Olympus' };

  it('drops the time zone the server does not know', () => {
    expect(withoutRefusedField(body, new ApiError(422, 'Zona desconocida', 'zona'))).toEqual({ nombre: 'Ana' });
  });

  it('drops a name the server refuses', () => {
    expect(withoutRefusedField(body, new ApiError(422, 'Nombre muy largo', 'nombre'))).toEqual({ zona: 'Mars/Olympus' });
  });

  it('gives up on other errors and on fields already left out', () => {
    expect(withoutRefusedField(body, new ApiError(503, 'Servidor ocupado'))).toBeNull();
    expect(withoutRefusedField(body, new ApiError(422, 'Otra cosa', 'plan'))).toBeNull();
    expect(withoutRefusedField({ nombre: 'Ana' }, new ApiError(422, 'Zona desconocida', 'zona'))).toBeNull();
    expect(withoutRefusedField(body, new Error('offline'))).toBeNull();
  });
});
