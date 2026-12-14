import type { MovementType } from '@/core/api/types';

type HintInput = {
  type: MovementType;
  amount: number;
  category?: string | null;
  account?: string | null;
  toAccount?: string | null;
};

export function entryHint({ type, amount, category, account, toAccount }: HintInput) {
  if (type === 'transfer') {
    if (!account || !toAccount) return 'Elige de qué cuenta a cuál · Telmoney no mueve dinero';
    return `De ${account} a ${toAccount} · Telmoney no mueve dinero`;
  }
  if (amount <= 0) return '';
  const name = (category ?? 'otros').toLocaleLowerCase('es');
  if (type === 'income') return account ? `Ingreso: ${name} a ${account}` : `Ingreso: ${name}`;
  return `Gasto en ${name}`;
}

export function entryError({ type, amount, account, toAccount }: HintInput) {
  if (amount <= 0) return 'Escribe un monto mayor a $0.';
  if (type === 'transfer' && (!account || !toAccount)) return 'Elige las dos cuentas.';
  return null;
}
