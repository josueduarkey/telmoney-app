import { icons, type IconName } from '@/design';
import type { Account } from '@/core/api/types';

export function accountIcon(account: Pick<Account, 'tipo' | 'nombre'>): IconName {
  const kind = `${account.tipo} ${account.nombre}`.toLowerCase();
  if (/efectivo|cash/.test(kind)) return icons.cash;
  if (/tarjeta|credito|credit|card/.test(kind)) return icons.card;
  return icons.bank;
}

export const isCreditCard = (account: Pick<Account, 'deuda' | 'limite'>) => account.deuda != null || account.limite != null;
