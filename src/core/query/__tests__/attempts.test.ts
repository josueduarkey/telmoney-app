import { createAttemptKeys } from '../attempts';

function setup() {
  let count = 0;
  return createAttemptKeys(() => `key-${++count}`);
}

describe('createAttemptKeys', () => {
  it('repeats the key when the same write is retried after a failure', () => {
    const attempts = setup();
    expect(attempts.keyFor({ tipo: 'expense', monto: 5 })).toBe('key-1');
    expect(attempts.keyFor({ tipo: 'expense', monto: 5 })).toBe('key-1');
  });

  it('uses a new key when the write changes', () => {
    const attempts = setup();
    expect(attempts.keyFor({ monto: 5 })).toBe('key-1');
    expect(attempts.keyFor({ monto: 6 })).toBe('key-2');
  });

  it('uses a new key for the same write once the first one is saved', () => {
    const attempts = setup();
    attempts.keyFor({ monto: 5 });
    attempts.done({ monto: 5 });
    expect(attempts.keyFor({ monto: 5 })).toBe('key-2');
  });

  it('keeps the keys of different writes apart', () => {
    const attempts = setup();
    attempts.keyFor(1);
    attempts.keyFor(2);
    attempts.done(2);
    expect(attempts.keyFor(1)).toBe('key-1');
  });
});
