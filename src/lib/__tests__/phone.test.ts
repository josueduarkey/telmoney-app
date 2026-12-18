import { formatPhone, toE164 } from '../phone';

describe('formatPhone', () => {
  it('keeps a single plus sign', () => {
    expect(formatPhone('+50376753999')).toBe('+503 7675 3999');
    expect(formatPhone('50376753999')).toBe('+503 7675 3999');
  });

  it('leaves other countries ungrouped', () => {
    expect(formatPhone('+1 555 0100')).toBe('+15550100');
  });
});

describe('toE164', () => {
  it('reads eight digits as a Salvadoran number', () => {
    expect(toE164('7675 3999')).toBe('+50376753999');
    expect(toE164('2222-1111')).toBe('+50322221111');
  });

  it('keeps a number that brings its country code', () => {
    expect(toE164('+1 (555) 010-0100')).toBe('+15550100100');
    expect(toE164('503 7675 3999')).toBe('+50376753999');
  });

  it('refuses what cannot be a phone', () => {
    expect(toE164('1234')).toBeNull();
    expect(toE164('12345678')).toBeNull();
    expect(toE164('')).toBeNull();
  });
});
