import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { newIdempotencyKey } from '@/core/api/client';
import { queryKeys } from '@/core/query/keys';

import { fetchFixedPayments, fetchIncomes, markFixedPaid } from './api';

export function useFixedPayments() {
  return useQuery({ queryKey: queryKeys.fixedPayments, queryFn: fetchFixedPayments });
}

export function useIncomes() {
  return useQuery({ queryKey: queryKeys.incomes, queryFn: fetchIncomes });
}

export function useMarkFixedPaid() {
  const client = useQueryClient();
  const mutation = useMutation({
    mutationFn: ({ id, key }: { id: number; key: string }) => markFixedPaid(id, key),
    onSuccess: () =>
      Promise.all([
        client.invalidateQueries({ queryKey: queryKeys.fixedPayments }),
        client.invalidateQueries({ queryKey: queryKeys.movementsRoot }),
        client.invalidateQueries({ queryKey: queryKeys.accounts }),
        client.invalidateQueries({ queryKey: queryKeys.me }),
      ]),
  });
  return { ...mutation, markPaid: (id: number) => mutation.mutateAsync({ id, key: newIdempotencyKey() }) };
}
