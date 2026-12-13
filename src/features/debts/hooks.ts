import { useQuery } from '@tanstack/react-query';

import type { NewDebt } from '@/core/api/types';
import { moneyKeys, queryKeys } from '@/core/query/keys';
import { useKeyedMutation } from '@/core/query/mutation';

import { createDebt, fetchDebts, payDebt, settleDebt } from './api';

export function useDebts() {
  const query = useQuery({ queryKey: queryKeys.debts, queryFn: fetchDebts });
  const owedToMe = query.data?.me_deben ?? [];
  const iOwe = query.data?.debo ?? [];
  const sum = (list: typeof owedToMe) => list.reduce((total, debt) => total + debt.pendiente, 0);
  return { ...query, owedToMe, iOwe, owedToMeTotal: sum(owedToMe), iOweTotal: sum(iOwe) };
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
