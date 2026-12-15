import { goalChanges } from '../changes';

const goal = { nombre: 'moto', meta: 1500, fecha: '2026-11-30' };

describe('goalChanges', () => {
  it('sends only what changed', () => {
    expect(goalChanges(goal, { ...goal, meta: 2000 })).toEqual({ meta: 2000 });
  });

  it('takes the date off with null', () => {
    expect(goalChanges(goal, { ...goal, fecha: null })).toEqual({ fecha: null });
  });

  it('has nothing to send when nothing changed', () => {
    expect(goalChanges(goal, { ...goal })).toBeNull();
  });
});
