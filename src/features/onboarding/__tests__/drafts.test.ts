import { toNewAccount, toNewIncome } from '../drafts';

describe('onboarding drafts', () => {
  it('builds accounts and skips unnamed ones', () => {
    expect(toNewAccount({ id: '1', kind: 'cash', name: ' Efectivo ', balance: '20,5' })).toEqual({ nombre: 'Efectivo', tipo: 'cash', saldo: 20.5 });
    expect(toNewAccount({ id: '2', kind: 'bank', name: '  ', balance: '' })).toBeNull();
  });

  it('saves what a card owes as a negative balance', () => {
    expect(toNewAccount({ id: '1', kind: 'card', name: 'Visa', balance: '200' })).toEqual({ nombre: 'Visa', tipo: 'card', saldo: -200 });
    expect(toNewAccount({ id: '2', kind: 'card', name: 'Visa', balance: '' })).toEqual({ nombre: 'Visa', tipo: 'card', saldo: null });
  });

  it('builds a fixed income with pay days', () => {
    expect(toNewIncome({ name: 'Salario', amount: '325.50', frequency: 'quincenal' })).toEqual({
      nombre: 'Salario',
      tipo: 'fijo',
      monto: 325.5,
      frecuencia: 'quincenal',
      dias: [15, 31],
    });
    expect(toNewIncome({ name: 'Salario', amount: '', frequency: 'mensual' })).toBeNull();
  });
});
