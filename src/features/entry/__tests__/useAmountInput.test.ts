import { pushKey, type KeypadKey } from '../hooks/useAmountInput';

const type = (keys: KeypadKey[]) => keys.reduce(pushKey, 0);

describe('pushKey', () => {
  it('fills from the right like an ATM', () => {
    expect(type(['5', '5', '0'])).toBe(550);
    expect(type(['5', '5', '0', '5'])).toBe(5505);
  });

  it('supports double zero and delete', () => {
    expect(type(['1', '00'])).toBe(100);
    expect(type(['1', '2', 'delete'])).toBe(1);
    expect(type(['delete'])).toBe(0);
  });

  it('ignores leading zeros and caps the amount', () => {
    expect(type(['0', '0', '7'])).toBe(7);
    expect(pushKey(99_999_999, '9')).toBe(99_999_999);
  });
});
