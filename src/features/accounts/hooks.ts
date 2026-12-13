import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '@/core/query/keys';

import { fetchAccounts } from './api';

export function useAccounts() {
  return useQuery({ queryKey: queryKeys.accounts, queryFn: fetchAccounts });
}

export function useActiveAccounts() {
  const query = useAccounts();
  const accounts = (query.data ?? []).filter((a) => a.activa);
  const total = accounts.filter((a) => !a.reservada).reduce((sum, a) => sum + (a.saldo ?? 0), 0);
  return { ...query, accounts, total };
}
