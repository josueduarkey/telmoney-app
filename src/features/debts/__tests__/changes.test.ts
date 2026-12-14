import { debtChanges } from '../changes';

const debt = { persona: 'Juan', monto: 20, descripcion: null, vence: '2026-12-20' };
const draft = { persona: 'Juan', monto: 20, descripcion: '', vence: '2026-12-20' };

describe('debtChanges', () => {
  it('sends only what changed', () => {
    expect(debtChanges(debt, { ...draft, monto: 25 })).toEqual({ monto: 25 });
  });

  it('clears the note and the date', () => {
    expect(debtChanges({ ...debt, descripcion: 'la cena' }, { ...draft, vence: null })).toEqual({ descripcion: '', vence: null });
  });

  it('has nothing to send when nothing changed', () => {
    expect(debtChanges(debt, draft)).toBeNull();
  });
});
