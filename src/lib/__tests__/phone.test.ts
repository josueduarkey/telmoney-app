import { formatPhone } from '../phone';

describe('formatPhone', () => {
  it('keeps a single plus sign', () => {
    expect(formatPhone('+50376753999')).toBe('+503 7675 3999');
    expect(formatPhone('50376753999')).toBe('+503 7675 3999');
  });

  it('leaves other countries ungrouped', () => {
    expect(formatPhone('+1 555 0100')).toBe('+15550100');
  });
});
