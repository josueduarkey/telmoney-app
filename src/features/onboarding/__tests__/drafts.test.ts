import { customAccount, mainAccounts, nextPayLine, toNewAccount, toNewIncome } from '../drafts';

describe('onboarding drafts', () => {
  it('builds an account with or without a balance', () => {
    const cash = mainAccounts.find((choice) => choice.id === 'cash')!;
    expect(toNewAccount(cash, '20,5')).toEqual({ nombre: 'Efectivo', tipo: 'cash', saldo: 20.5 });
    expect(toNewAccount(cash, '')).toEqual({ nombre: 'Efectivo', tipo: 'cash', saldo: null });
  });

  it('names a typed account with a capital letter', () => {
    expect(customAccount('  caja   de crédito ')).toEqual({ id: 'custom:caja de crédito', name: 'Caja de crédito', kind: 'bank', group: 'Tus cuentas' });
  });

  it('builds the salary from the pay days', () => {
    expect(toNewIncome('quincenal', '325.50')).toEqual({ nombre: 'Salario', tipo: 'fijo', monto: 325.5, frecuencia: 'quincenal', dias: [15, 31] });
    expect(toNewIncome('fin', '')).toEqual({ nombre: 'Salario', tipo: 'variable', frecuencia: 'mensual', dias: [31] });
    expect(toNewIncome('otro', '500')).toBeNull();
  });

  it('says when the next payday is', () => {
    expect(nextPayLine('quincenal', new Date(2025, 11, 5))).toBe('Tu próxima quincena es el lunes 15: faltan 10 días.');
    expect(nextPayLine('fin', new Date(2025, 11, 5))).toBe('Tu próximo pago es el miércoles 31: faltan 26 días.');
    expect(nextPayLine('quincenal', new Date(2025, 11, 15))).toBe('Tu próxima quincena es el lunes 15: es hoy.');
  });
});
