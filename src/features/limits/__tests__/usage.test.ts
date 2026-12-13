import { limitUsage } from '../usage';

describe('limitUsage', () => {
  it('uses the current period cap when present', () => {
    expect(limitUsage({ limite: 100, limite_del_tramo: 50, gastado: 20 })).toEqual({ cap: 50, spent: 20, left: 30, ratio: 0.4, over: false });
  });

  it('flags overspending', () => {
    expect(limitUsage({ limite: 40, limite_del_tramo: null, gastado: 50 }).over).toBe(true);
  });
});
