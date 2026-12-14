import { bankOf, isJustTheBank } from '../logos';

describe('bankOf', () => {
  it('recognizes banks without accents or case', () => {
    expect(bankOf('Banco Agrícola')?.slug).toBe('agricola');
    expect(bankOf('BAC Credomatic')?.slug).toBe('bac');
    expect(bankOf('Tarjeta Cuscatlán')?.slug).toBe('cuscatlan');
  });

  it('matches whole words only', () => {
    expect(bankOf('Bacalao')).toBeNull();
    expect(bankOf('Efectivo')).toBeNull();
  });

  it('prefers the longest alias', () => {
    expect(bankOf('Banco Azul')?.alias).toBe('banco azul');
  });
});

describe('isJustTheBank', () => {
  it('is true when the name is only the bank', () => {
    expect(isJustTheBank('Banco Agrícola')).toBe(true);
    expect(isJustTheBank('Agrícola ahorro')).toBe(false);
  });
});
