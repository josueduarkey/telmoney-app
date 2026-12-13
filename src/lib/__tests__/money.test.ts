import { formatMoney, fromCents, parseAmount, splitMoney, toCents } from '../money';

describe('money', () => {
  it('splits whole and cents with thousands separators', () => {
    expect(splitMoney(1234.5)).toEqual({ whole: '1,234', cents: '50' });
  });

  it('formats signs', () => {
    expect(formatMoney(5.5)).toBe('$5.50');
    expect(formatMoney(-5.5)).toBe('−$5.50');
    expect(formatMoney(5.5, { sign: 'always' })).toBe('+$5.50');
    expect(formatMoney(-5.5, { sign: 'never' })).toBe('$5.50');
  });

  it('converts cents without float drift', () => {
    expect(toCents(19.99)).toBe(1999);
    expect(fromCents(1999)).toBe(19.99);
  });

  it('parses typed amounts', () => {
    expect(parseAmount('12,5')).toBe(12.5);
    expect(parseAmount('$ 1.234')).toBe(1.23);
    expect(parseAmount('')).toBeNull();
  });
});
