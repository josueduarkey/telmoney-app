import { limitUsage } from '../usage';

describe('limitUsage', () => {
  it('measures spending against the current period cap', () => {
    expect(limitUsage({ limite_del_tramo: 50, gastado: 20 })).toEqual({ cap: 50, spent: 20, left: 30, ratio: 0.4, over: false });
  });

  it('flags overspending', () => {
    expect(limitUsage({ limite_del_tramo: 40, gastado: 50 }).over).toBe(true);
  });
});
