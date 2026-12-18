import { useQueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';
import { useEffect } from 'react';

import { queryKeys } from '@/core/query/keys';

/** Marks that a profile was just started in the app. The chat never welcomed it, so Inicio opens the welcome steps. */
export function useMarkWelcomePending() {
  const client = useQueryClient();
  return () => client.setQueryData(queryKeys.welcomePending, true);
}

/** Opens the welcome steps once after a profile is started in the app, if it still has no accounts. */
export function useOpenPendingWelcome(accountCount: number | undefined) {
  const client = useQueryClient();
  useEffect(() => {
    if (accountCount === undefined || !client.getQueryData(queryKeys.welcomePending)) return;
    client.setQueryData(queryKeys.welcomePending, false);
    if (accountCount === 0) router.push('/bienvenida');
  }, [accountCount, client]);
}
