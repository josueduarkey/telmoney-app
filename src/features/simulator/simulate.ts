import { formatMoney } from '@/lib/money';

import type { AvailableToday } from './types';

export type Verdict = 'fits' | 'tight' | 'short';

export type Simulation = { verdict: Verdict; title: string; detail: string };

type Input = {
  price: number;
  /** What the server says can be spent; null when the person has not given their balances. */
  today: AvailableToday | null;
  /** The account that pays. `balance` is null for a credit card, which has nothing to run out of. */
  account: { name: string; balance: number | null } | null;
  /** Already written for a sentence: «hasta el 30 dic». */
  until: string;
};

const cents = (amount: number) => Math.round(amount * 100) / 100;

/** Answers «¿me alcanza?» with the same rules as the bot (conversacion/preguntas_libres.py, puedo_comprar). */
export function simulatePurchase({ price, today, account, until }: Input): Simulation {
  const accountGap = account?.balance == null ? 0 : cents(price - account.balance);
  const inAccount = account && account.balance != null ? `En ${account.name} te quedarían ${formatMoney(cents(account.balance - price))}.` : '';

  if (today) {
    const free = cents(Math.max(today.por_ingresos * today.dias - today.gastado, 0));
    const fitsToday = price <= Math.max(today.queda, 0);
    if (!fitsToday && price > free) {
      return { verdict: 'short', title: 'Ahorita no te alcanza', detail: `Te faltarían ${formatMoney(cents(price - free))} ${until}.` };
    }
    if (accountGap <= 0) {
      if (fitsToday) {
        return { verdict: 'fits', title: 'Te alcanza', detail: `Hoy te quedarían ${formatMoney(cents(today.queda - price))} para gastar.` };
      }
      const days = Math.max(today.dias, 1);
      return {
        verdict: 'tight',
        title: 'Puedes, pero se sale de lo de hoy',
        detail: `Lo que puedes gastar por día bajaría de ${formatMoney(cents(free / days))} a ${formatMoney(cents((free - price) / days))} ${until}.`,
      };
    }
  }

  if (account && accountGap > 0) {
    return { verdict: 'short', title: `No te alcanza con ${account.name}`, detail: `Ahí te faltan ${formatMoney(accountGap)}.` };
  }
  return { verdict: 'fits', title: 'Te alcanza', detail: inAccount };
}
