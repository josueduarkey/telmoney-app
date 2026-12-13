import { useQuery } from '@tanstack/react-query';

import { moneyKeys, queryKeys } from '@/core/query/keys';
import { useKeyedMutation } from '@/core/query/mutation';

import { fetchFixedPayments, fetchIncomes, markFixedPaid } from './api';

export function useFixedPayments() {
  return useQuery({ queryKey: queryKeys.fixedPayments, queryFn: fetchFixedPayments });
}

export function useIncomes() {
  return useQuery({ queryKey: queryKeys.incomes, queryFn: fetchIncomes });
}

export function useMarkFixedPaid() {
  return useKeyedMutation((id: number, key) => markFixedPaid(id, key), moneyKeys);
}
