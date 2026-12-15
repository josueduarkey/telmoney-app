import type { Account } from '@/core/api/types';

import { accountsTotal, parseIds, toggleId } from '../hidden';

const account = (id: number, saldo: number, reservada = false) => ({ id, saldo, reservada }) as Account;

describe('hidden accounts', () => {
  it('hides and shows an account', () => {
    expect(toggleId([1], 2)).toEqual([1, 2]);
    expect(toggleId([1, 2], 1)).toEqual([2]);
  });

  it('survives a broken stored value', () => {
    expect(parseIds(null)).toEqual([]);
    expect(parseIds('nope')).toEqual([]);
    expect(parseIds('[1,"2",3]')).toEqual([1, 3]);
  });

  it('leaves reserved money out of the total', () => {
    expect(accountsTotal([account(1, 100), account(2, 50, true), account(3, -20)])).toBe(80);
  });
});
