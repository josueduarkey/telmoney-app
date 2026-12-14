import { useAuth } from '@clerk/expo';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import * as SecureStore from 'expo-secure-store';

import { queryKeys } from '@/core/query/keys';

type Preference = 'hide-balances' | 'module-numero' | 'module-simulador' | 'module-noche';

const storageKey = (name: Preference, userId: string) => `${name}-${userId}`;

export function useDevicePreference(name: Preference, fallback = false) {
  const { userId } = useAuth();
  const client = useQueryClient();
  const queryKey = queryKeys.preference(name, userId);

  const query = useQuery({
    queryKey,
    queryFn: async () => {
      const stored = await SecureStore.getItemAsync(storageKey(name, userId!));
      return stored == null ? fallback : stored === '1';
    },
    enabled: !!userId,
    staleTime: Infinity,
  });

  const set = (value: boolean) => {
    client.setQueryData(queryKey, value);
    if (userId) SecureStore.setItemAsync(storageKey(name, userId), value ? '1' : '0');
  };

  return [query.data ?? fallback, set] as const;
}

export const useHideBalances = () => useDevicePreference('hide-balances');

export const useDailyNumberModule = () => useDevicePreference('module-numero');

export const useSimulatorModule = () => useDevicePreference('module-simulador');

export const useNightModule = () => useDevicePreference('module-noche');
