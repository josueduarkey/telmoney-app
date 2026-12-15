import { alertsSummary, toggleAlertDay } from '../alerts';

describe('toggleAlertDay', () => {
  it('keeps the days from the earliest warning to the last', () => {
    expect(toggleAlertDay([3, 1], 7)).toEqual([7, 3, 1]);
  });

  it('does not go over three days', () => {
    expect(toggleAlertDay([7, 3, 1], 0)).toEqual([7, 3, 1]);
  });

  it('removes a day but never the last one', () => {
    expect(toggleAlertDay([3, 1], 1)).toEqual([3]);
    expect(toggleAlertDay([3], 3)).toEqual([3]);
  });
});

describe('alertsSummary', () => {
  it('says when the warnings arrive', () => {
    expect(alertsSummary({ activo: true, dias: [1, 3] })).toBe('3 y 1 días antes');
    expect(alertsSummary({ activo: true, dias: [1] })).toBe('1 día antes');
    expect(alertsSummary({ activo: true, dias: [3, 0] })).toBe('3 días antes y el mismo día');
    expect(alertsSummary({ activo: true, dias: [0] })).toBe('El mismo día');
  });

  it('says when they are off', () => {
    expect(alertsSummary({ activo: false, dias: [3, 1] })).toBe('Apagados');
  });
});
