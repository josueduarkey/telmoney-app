import { useAuth } from '@clerk/expo';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import * as SecureStore from 'expo-secure-store';

import { queryKeys } from '@/core/query/keys';

const storageKey = (userId: string) => `whatsapp-later-${userId}`;

export function useConnectLater() {
  const { userId } = useAuth();
  const client = useQueryClient();
  const queryKey = queryKeys.connectLater(userId);

  const query = useQuery({
    queryKey,
    queryFn: async () => (await SecureStore.getItemAsync(storageKey(userId!))) === '1',
    enabled: !!userId,
    staleTime: Infinity,
  });

  const postpone = async () => {
    if (userId) await SecureStore.setItemAsync(storageKey(userId), '1');
    client.setQueryData(queryKey, true);
  };

  return { later: query.data ?? false, isPending: query.isPending, postpone };
}
