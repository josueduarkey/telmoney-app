import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { newIdempotencyKey } from '@/core/api/client';
import type { NewMovement } from '@/core/api/types';
import { queryKeys } from '@/core/query/keys';

import { createMovement, deleteMovement, fetchMovements, type MovementFilters } from './api';

export function useMovementFeed(filters: MovementFilters) {
  return useInfiniteQuery({
    queryKey: queryKeys.movements(filters),
    queryFn: ({ pageParam }) => fetchMovements(filters, pageParam),
    initialPageParam: undefined as number | undefined,
    getNextPageParam: (last) => (last.hay_mas ? last.movimientos.at(-1)?.id : undefined),
    select: (data) => data.pages.flatMap((page) => page.movimientos),
  });
}

export function useMovementsInRange(from: string, to: string) {
  return useQuery({
    queryKey: queryKeys.movements({ from, to, all: true }),
    queryFn: async () => {
      const items = [];
      let before: number | undefined;
      for (let page = 0; page < 10; page++) {
        const result = await fetchMovements({ from, to }, before);
        items.push(...result.movimientos);
        if (!result.hay_mas) break;
        before = result.movimientos.at(-1)?.id;
      }
      return items;
    },
  });
}

function useInvalidateMoney() {
  const client = useQueryClient();
  return () =>
    Promise.all([
      client.invalidateQueries({ queryKey: queryKeys.movementsRoot }),
      client.invalidateQueries({ queryKey: queryKeys.accounts }),
      client.invalidateQueries({ queryKey: queryKeys.fixedPayments }),
      client.invalidateQueries({ queryKey: queryKeys.plan }),
    ]);
}

type Keyed<T> = T & { idempotencyKey: string };

export function useCreateMovement() {
  const invalidate = useInvalidateMoney();
  const mutation = useMutation({
    mutationFn: ({ idempotencyKey, ...body }: Keyed<NewMovement>) => createMovement(body, idempotencyKey),
    onSuccess: invalidate,
  });
  return { ...mutation, create: (body: NewMovement) => mutation.mutateAsync({ ...body, idempotencyKey: newIdempotencyKey() }) };
}

export function useDeleteMovement() {
  const invalidate = useInvalidateMoney();
  const mutation = useMutation({
    mutationFn: ({ id, idempotencyKey }: Keyed<{ id: number }>) => deleteMovement(id, idempotencyKey),
    onSuccess: invalidate,
  });
  return { ...mutation, remove: (id: number) => mutation.mutateAsync({ id, idempotencyKey: newIdempotencyKey() }) };
}
