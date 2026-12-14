import { icons, type IconName } from '@/design';
import type { Account } from '@/core/api/types';

export function accountIcon(account: Pick<Account, 'tipo' | 'nombre'>): IconName {
  const kind = `${account.tipo} ${account.nombre}`.toLowerCase();
  if (/efectivo|cash/.test(kind)) return icons.cash;
  if (/tarjeta|credito|credit|card/.test(kind)) return icons.card;
  return icons.bank;
}

export const isCreditCard = (account: Pick<Account, 'deuda' | 'limite'>) => account.deuda != null || account.limite != null;

const kindLabels: Record<string, string> = {
  cash: 'Efectivo',
  bank: 'Banco',
  card: 'Tarjeta',
  savings: 'Ahorro',
  wallet: 'Billetera',
  apuestas: 'Apuestas',
};

export function accountKindLabel(account: Pick<Account, 'tipo' | 'reservada'>) {
  const kind = kindLabels[account.tipo] ?? 'Cuenta';
  return account.reservada ? `${kind} · Reservada` : kind;
}

export function shownBalance(account: Pick<Account, 'deuda' | 'limite' | 'saldo'>) {
  return isCreditCard(account) ? (account.deuda ?? 0) : (account.saldo ?? 0);
}
