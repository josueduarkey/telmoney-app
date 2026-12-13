import { useCallback, useState } from 'react';

import { fromCents } from '@/lib/money';

const MAX_CENTS = 99_999_999;

export type KeypadKey = '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '00' | 'delete';

export function pushKey(cents: number, key: KeypadKey) {
  if (key === 'delete') return Math.floor(cents / 10);
  const next = Number(`${cents}${key}`);
  return next > MAX_CENTS ? cents : next;
}

export function useAmountInput(initialCents = 0) {
  const [cents, setCents] = useState(initialCents);
  const press = useCallback((key: KeypadKey) => setCents((current) => pushKey(current, key)), []);
  const clear = useCallback(() => setCents(0), []);
  return { cents, amount: fromCents(cents), press, clear };
}
