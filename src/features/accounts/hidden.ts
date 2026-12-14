import type { Account } from '@/core/api/types';

export const toggleId = (ids: number[], id: number) => (ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id]);

export function parseIds(stored: string | null): number[] {
  try {
    const value: unknown = JSON.parse(stored ?? '[]');
    return Array.isArray(value) ? value.filter((item): item is number => typeof item === 'number') : [];
  } catch {
    return [];
  }
}

/** Money set aside («no se toca») is listed but never counted as available. */
export const accountsTotal = (accounts: Account[]) =>
  accounts.filter((account) => !account.reservada).reduce((sum, account) => sum + (account.saldo ?? 0), 0);
