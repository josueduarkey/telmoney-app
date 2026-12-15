import { useInfiniteQuery, useQuery, useQueryClient, type InfiniteData, type QueryClient } from '@tanstack/react-query';
import { useCallback, useSyncExternalStore } from 'react';

import type { Movement, MovementChanges, NewMovement } from '@/core/api/types';
import { moneyKeys, queryKeys } from '@/core/query/keys';
import { useKeyedMutation } from '@/core/query/mutation';

import { createMovement, deleteMovement, fetchMovements, updateMovement, type MovementFilters } from './api';

type Page = Awaited<ReturnType<typeof fetchMovements>>;

export function useMovementFeed(filters: MovementFilters) {
  return useInfiniteQuery({
    queryKey: queryKeys.movements(filters),
    queryFn: ({ pageParam }) => fetchMovements(filters, pageParam),
    initialPageParam: undefined as number | undefined,
    getNextPageParam: (last) => (last.hay_mas ? last.movimientos.at(-1)?.id : undefined),
    select: (data) => data.pages.flatMap((page) => page.movimientos),
  });
}

async function fetchAllMovements(filters: MovementFilters) {
  const items: Movement[] = [];
  let before: number | undefined;
  for (let page = 0; page < 10; page++) {
    const result = await fetchMovements(filters, before);
    items.push(...result.movimientos);
    if (!result.hay_mas) break;
    before = result.movimientos.at(-1)?.id;
  }
  return items;
}

export function useMovementsInRange(from: string, to: string) {
  return useQuery({
    queryKey: queryKeys.movements({ from, to, all: true }),
    queryFn: () => fetchAllMovements({ from, to }),
  });
}

export function useAccountMovements(accountId: number, from: string, to: string) {
  return useQuery({
    queryKey: queryKeys.movements({ from, to, accountId, all: true }),
    queryFn: () => fetchAllMovements({ from, to, accountId }),
    enabled: accountId > 0,
  });
}

/** Reloads every movements list on screen, whatever its filters. */
export function useRefreshMovements() {
  const client = useQueryClient();
  return () => client.refetchQueries({ queryKey: queryKeys.movementsRoot, type: 'active' });
}

function findCached(client: QueryClient, id: number) {
  for (const [, data] of client.getQueriesData<InfiniteData<Page> | Movement[]>({ queryKey: queryKeys.movementsRoot })) {
    const list = Array.isArray(data) ? data : data?.pages.flatMap((page) => page.movimientos);
    const found = list?.find((movement) => movement.id === id);
    if (found) return found;
  }
  return undefined;
}

export function useCachedMovement(id: number) {
  const client = useQueryClient();
  const subscribe = useCallback((notify: () => void) => client.getQueryCache().subscribe(notify), [client]);
  const read = () => findCached(client, id);
  return useSyncExternalStore(subscribe, read, read);
}

export function useCreateMovement() {
  return useKeyedMutation((body: NewMovement, key) => createMovement(body, key), moneyKeys);
}

export function useUpdateMovement() {
  return useKeyedMutation(({ id, changes }: { id: number; changes: MovementChanges }, key) => updateMovement(id, changes, key), moneyKeys);
}

export function useDeleteMovement() {
  return useKeyedMutation((id: number, key) => deleteMovement(id, key), moneyKeys);
}
