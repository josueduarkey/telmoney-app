import type { NewAccount, NewIncome } from '@/core/api/types';
import { debtToBalance, parseAmount } from '@/lib/money';

export type AccountKind = 'cash' | 'bank' | 'card';

export type AccountDraft = { id: string; kind: AccountKind; name: string; balance: string };

export type Frequency = 'quincenal' | 'mensual' | 'semanal';

export type IncomeDraft = { name: string; amount: string; frequency: Frequency };

export const accountPresets: { kind: AccountKind; name: string }[] = [
  { kind: 'cash', name: 'Efectivo' },
  { kind: 'bank', name: 'Cuenta de banco' },
  { kind: 'card', name: 'Tarjeta de crédito' },
];

const payDays: Record<Frequency, number[]> = { quincenal: [15, 31], mensual: [31], semanal: [5] };

export const frequencyHint: Record<Frequency, string> = {
  quincenal: 'Los días 15 y último de cada mes.',
  mensual: 'El último día de cada mes.',
  semanal: 'Cada viernes.',
};

export function toNewAccount(draft: AccountDraft): NewAccount | null {
  const name = draft.name.trim();
  if (!name) return null;
  const amount = parseAmount(draft.balance);
  return { nombre: name, tipo: draft.kind, saldo: draft.kind === 'card' && amount != null ? debtToBalance(amount) : amount };
}

export function toNewIncome(draft: IncomeDraft): NewIncome | null {
  const amount = parseAmount(draft.amount);
  const name = draft.name.trim();
  if (!name || !amount) return null;
  return { nombre: name, tipo: 'fijo', monto: amount, frecuencia: draft.frequency, dias: payDays[draft.frequency] };
}
