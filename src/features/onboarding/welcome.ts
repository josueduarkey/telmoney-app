import { useAuth } from '@clerk/expo';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import { useCallback, useEffect } from 'react';

import { queryKeys } from '@/core/query/keys';

const storageKey = (userId: string) => `welcome-pending-${userId}`;

/**
 * Whether a profile started in the app still owes its welcome steps. It is kept on the phone, so closing the app
 * between the start and Inicio does not skip them.
 */
function useWelcomeFlag() {
  const { userId } = useAuth();
  const client = useQueryClient();

  const query = useQuery({
    queryKey: queryKeys.welcomePending(userId),
    queryFn: async () => (await SecureStore.getItemAsync(storageKey(userId!))) === '1',
    enabled: !!userId,
    staleTime: Infinity,
  });

  const set = useCallback(
    async (pending: boolean) => {
      client.setQueryData(queryKeys.welcomePending(userId), pending);
      if (!userId) return;
      if (pending) await SecureStore.setItemAsync(storageKey(userId), '1');
      else await SecureStore.deleteItemAsync(storageKey(userId));
    },
    [client, userId],
  );

  return { pending: query.data ?? false, set };
}

/** Marks the welcome steps as owed before the profile is started, and takes it back if the start fails. */
export function useMarkWelcomePending() {
  const { set } = useWelcomeFlag();
  return { mark: () => set(true), unmark: () => set(false) };
}

/** Opens the welcome steps once after a profile is started in the app, if it still has no accounts. */
export function useOpenPendingWelcome(accountCount: number | undefined) {
  const { pending, set } = useWelcomeFlag();
  useEffect(() => {
    if (accountCount === undefined || !pending) return;
    set(false);
    if (accountCount === 0) router.push('/bienvenida');
  }, [accountCount, pending, set]);
}
