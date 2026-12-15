import { useQuery } from '@tanstack/react-query';

import type { AccountChanges, NewAccount } from '@/core/api/types';
import { moneyKeys, queryKeys } from '@/core/query/keys';
import { useKeyedMutation } from '@/core/query/mutation';

import { createAccount, fetchAccounts, updateAccount } from './api';

export function useAccounts() {
  return useQuery({ queryKey: queryKeys.accounts, queryFn: fetchAccounts });
}

export function useActiveAccounts() {
  const query = useAccounts();
  const accounts = (query.data ?? []).filter((a) => a.activa);
  return { ...query, accounts };
}

export function useCreateAccount() {
  return useKeyedMutation((body: NewAccount, key) => createAccount(body, key), moneyKeys);
}

export function useUpdateAccount() {
  return useKeyedMutation(({ id, changes }: { id: number; changes: AccountChanges }, key) => updateAccount(id, changes, key), moneyKeys);
}
