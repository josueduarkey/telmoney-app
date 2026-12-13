import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import * as Linking from 'expo-linking';
import { AppState } from 'react-native';
import { useEffect } from 'react';

import { env } from '@/core/config/env';
import { queryKeys } from '@/core/query/keys';

import { fetchMe, requestLinkCode, unlinkWhatsApp } from './api';

export function useMe(enabled = true) {
  return useQuery({ queryKey: queryKeys.me, queryFn: fetchMe, enabled });
}

export function useRefetchMeOnFocus(active: boolean) {
  const client = useQueryClient();
  useEffect(() => {
    if (!active) return;
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') client.invalidateQueries({ queryKey: queryKeys.me });
    });
    return () => subscription.remove();
  }, [active, client]);
}

export function useLinkWhatsApp() {
  return useMutation({
    mutationFn: requestLinkCode,
    onSuccess: ({ mensaje }) =>
      Linking.openURL(`https://wa.me/${env.whatsappNumber}?text=${encodeURIComponent(mensaje)}`),
  });
}

export function useUnlinkWhatsApp() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: unlinkWhatsApp,
    onSuccess: () => client.resetQueries(),
  });
}
