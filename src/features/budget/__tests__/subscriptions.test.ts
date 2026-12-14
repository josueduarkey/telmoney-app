import type { FixedPayment } from '@/core/api/types';

import {
  daysLeftLabel,
  daysUntil,
  dueSentence,
  groupSubscriptions,
  incomeNote,
  monthlyTotal,
  nameInitial,
  nextCharge,
  nextChargeLabel,
  quincenaTitle,
  remainingLabel,
  shareWidths,
} from '../subscriptions';

const item = (overrides: Partial<FixedPayment>): FixedPayment =>
  ({
    id: 1,
    nombre: 'Netflix',
    monto: 10,
    dia: 8,
    proximo: '2026-12-16',
    pagado_mes: false,
    tipo: 'fijo',
    cuenta: 'Efectivo',
    ...overrides,
  }) as FixedPayment;

describe('fortnight copy', () => {
  it('names the open fortnight and how many days are left', () => {
    expect(quincenaTitle(new Date(2026, 11, 1), new Date(2026, 11, 15))).toBe('TU QUINCENA · 1 AL 15 DIC');
    expect(daysLeftLabel(10)).toBe('Faltan 10 días');
    expect(daysLeftLabel(1)).toBe('Falta 1 día');
    expect(daysLeftLabel(0)).toBe('Cierra hoy');
  });

  it('says when the fortnight is already overspent and when income is missing', () => {
    expect(remainingLabel(12)).toBe('Te queda para gastar');
    expect(remainingLabel(-4)).toBe('Te pasaste por');
    expect(dueSentence(0, 15)).toBe('No tienes cobros antes del 15.');
    expect(dueSentence(1, 15)).toBe('1 suscripción se cobra antes del 15.');
    expect(dueSentence(2, 15)).toBe('2 suscripciones se cobran antes del 15.');
    expect(incomeNote(0)).toBe('Todavía no anotaste un ingreso para esta quincena.');
    expect(incomeNote(325.5)).toBe('El ingreso es el que pusiste en Perfil.');
  });

  it('fits spent and upcoming charges inside the income bar', () => {
    expect(shareWidths(40, 20, 100)).toEqual({ spent: 0.4, due: 0.2 });
    expect(shareWidths(80, 80, 100)).toEqual({ spent: 0.5, due: 0.5 });
    expect(shareWidths(10, 10, 0)).toEqual({ spent: 0, due: 0 });
  });
});

describe('subscriptions', () => {
  const items = [
    item({ id: 1, nombre: 'Netflix', monto: 10, dia: 8 }),
    item({ id: 2, nombre: 'Disney', monto: 15, dia: 3 }),
    item({ id: 3, nombre: 'Spotify', monto: 5, dia: 20, proximo: '2026-12-20' }),
    item({ id: 4, nombre: 'Luz', monto: null, dia: 5, pagado_mes: true, proximo: '2026-12-14' }),
  ];
  const nameOf = (entry: FixedPayment) => (entry.nombre === 'Spotify' ? 'Música' : entry.nombre === 'Luz' ? 'Servicios' : 'Streaming');

  it('sums known monthly amounts and groups them by category', () => {
    expect(monthlyTotal(items)).toBe(30);
    const groups = groupSubscriptions(items, nameOf);
    expect(groups.map((group) => group.name)).toEqual(['Streaming', 'Música', 'Servicios']);
    expect(groups[0].items.map((entry) => entry.nombre)).toEqual(['Disney', 'Netflix']);
    expect(groups[2].total).toBe(0);
  });

  it('picks the soonest unpaid charge', () => {
    const today = new Date(2026, 11, 13);
    expect(nextCharge(items)?.nombre).toBe('Netflix');
    expect(daysUntil('2026-12-16', today)).toBe(3);
    expect(nextChargeLabel(3)).toBe('Próximo cobro · en 3 días');
    expect(nextChargeLabel(1)).toBe('Próximo cobro · mañana');
    expect(nextChargeLabel(0)).toBe('Próximo cobro · hoy');
    expect(nextChargeLabel(-2)).toBe('Próximo cobro · hace 2 días');
    expect(nameInitial('  netflix')).toBe('N');
    expect(nameInitial('')).toBe('?');
  });
});
