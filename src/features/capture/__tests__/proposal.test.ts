import { toEntryDraft, toNewMovement } from '../proposal';

describe('capture proposal', () => {
  it('turns a proposal into a movement', () => {
    expect(toNewMovement({ tipo: 'expense', monto: 1.2, descripcion: 'bus', categoria_id: 4, cuenta_id: 2, a_cuenta_id: 9 })).toEqual({
      tipo: 'expense',
      monto: 1.2,
      descripcion: 'bus',
      categoria_id: 4,
      cuenta_id: 2,
      a_cuenta_id: null,
    });
  });

  it('does not save without an amount', () => {
    expect(toNewMovement({ tipo: 'expense', monto: null })).toBeNull();
  });

  it('keeps the transfer target and drops its category', () => {
    expect(toNewMovement({ tipo: 'transfer', monto: 50, categoria_id: 4, cuenta_id: 1, a_cuenta_id: 2, fecha: '2026-12-17' })).toEqual({
      tipo: 'transfer',
      monto: 50,
      descripcion: undefined,
      categoria_id: null,
      cuenta_id: 1,
      a_cuenta_id: 2,
      fecha: '2026-12-17',
    });
  });

  it('opens the entry sheet with what was understood', () => {
    expect(toEntryDraft({ tipo: 'income', monto: null, cuenta_id: 3 })).toEqual({
      tipo: 'income',
      monto: 0,
      descripcion: null,
      id_categoria: null,
      id_cuenta: 3,
      id_a_cuenta: null,
      fecha: '',
    });
  });
});
