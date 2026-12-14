import { useQuery } from '@tanstack/react-query';

import type { FixedPaymentChanges, NewFixed, NewIncome } from '@/core/api/types';
import { moneyKeys, queryKeys } from '@/core/query/keys';
import { useKeyedMutation } from '@/core/query/mutation';

import { createFixed, createIncome, deleteFixed, fetchFixedPayments, fetchIncomes, markFixedPaid, updateFixed } from './api';

export function useFixedPayments() {
  return useQuery({ queryKey: queryKeys.fixedPayments, queryFn: fetchFixedPayments });
}

export function useFixedPayment(id: number) {
  const query = useFixedPayments();
  return { ...query, item: query.data?.find((item) => item.id === id) };
}

export function useCreateFixed() {
  return useKeyedMutation((body: NewFixed, key) => createFixed(body, key), moneyKeys);
}

export function useUpdateFixed() {
  return useKeyedMutation(({ id, changes }: { id: number; changes: FixedPaymentChanges }, key) => updateFixed(id, changes, key), moneyKeys);
}

export function useDeleteFixed() {
  return useKeyedMutation((id: number, key) => deleteFixed(id, key), moneyKeys);
}

export function useIncomes() {
  return useQuery({ queryKey: queryKeys.incomes, queryFn: fetchIncomes });
}

export function useMarkFixedPaid() {
  return useKeyedMutation((id: number, key) => markFixedPaid(id, key), moneyKeys);
}

export function useCreateIncome() {
  return useKeyedMutation((body: NewIncome, key) => createIncome(body, key), [queryKeys.incomes, queryKeys.me]);
}
