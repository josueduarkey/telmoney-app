import { useAuth } from '@clerk/expo';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import * as SecureStore from 'expo-secure-store';

import { queryKeys } from '@/core/query/keys';

import { parseIds, toggleId } from './hidden';

const storageKey = (userId: string) => `hidden-accounts-${userId}`;

/** Accounts left out of Inicio on this phone. The server does not know about it. */
export function useHiddenAccounts() {
  const { userId } = useAuth();
  const client = useQueryClient();
  const queryKey = queryKeys.preference('hidden-accounts', userId);

  const query = useQuery({
    queryKey,
    queryFn: async () => parseIds(await SecureStore.getItemAsync(storageKey(userId!))),
    enabled: !!userId,
    staleTime: Infinity,
  });
  const ids = query.data ?? [];

  const toggle = (id: number) => {
    const next = toggleId(ids, id);
    client.setQueryData(queryKey, next);
    if (userId) SecureStore.setItemAsync(storageKey(userId), JSON.stringify(next));
  };

  return { ids, isHidden: (id: number) => ids.includes(id), toggle };
}
