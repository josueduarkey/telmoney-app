import { useQuery } from '@tanstack/react-query';

import type { DebtChanges, NewDebt } from '@/core/api/types';
import { moneyKeys, queryKeys } from '@/core/query/keys';
import { useKeyedMutation } from '@/core/query/mutation';

import { createDebt, deleteDebt, fetchDebts, payDebt, settleDebt, updateDebt } from './api';

export function useDebts() {
  const query = useQuery({ queryKey: queryKeys.debts, queryFn: fetchDebts });
  const owedToMe = query.data?.me_deben ?? [];
  const iOwe = query.data?.debo ?? [];
  const sum = (list: typeof owedToMe) => list.reduce((total, debt) => total + debt.pendiente, 0);
  return { ...query, owedToMe, iOwe, owedToMeTotal: sum(owedToMe), iOweTotal: sum(iOwe) };
}

export function useDebt(id: number) {
  const query = useDebts();
  return { ...query, debt: [...query.owedToMe, ...query.iOwe].find((item) => item.id === id) };
}

export function useUpdateDebt() {
  return useKeyedMutation(({ id, changes }: { id: number; changes: DebtChanges }, key) => updateDebt(id, changes, key), moneyKeys);
}

export function useDeleteDebt() {
  return useKeyedMutation((id: number, key) => deleteDebt(id, key), moneyKeys);
}

export function useCreateDebt() {
  return useKeyedMutation((body: NewDebt, key) => createDebt(body, key), moneyKeys);
}

export function usePayDebt() {
  return useKeyedMutation(({ id, amount }: { id: number; amount: number }, key) => payDebt(id, amount, key), moneyKeys);
}

export function useSettleDebt() {
  return useKeyedMutation((id: number, key) => settleDebt(id, key), moneyKeys);
}
