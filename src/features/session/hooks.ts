import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import * as Linking from 'expo-linking';
import { AppState } from 'react-native';
import { useEffect } from 'react';

import { env } from '@/core/config/env';
import { queryKeys } from '@/core/query/keys';
import { useKeyedMutation } from '@/core/query/mutation';

import { fetchMe, fetchProfileSettings, requestLinkCode, startProfile, unlinkWhatsApp, updateProfile } from './api';
import { hasWhatsApp, withoutRefusedField } from './profile';
import type { ProfileChanges, StartProfile } from './types';

export function useMe(enabled = true) {
  return useQuery({ queryKey: queryKeys.me, queryFn: fetchMe, enabled });
}

export function useHasWhatsApp() {
  return hasWhatsApp(useMe().data);
}

/**
 * Starts the profile without WhatsApp and puts it in the cache, so the app opens Inicio without asking again.
 * If the server refuses the name or the time zone, it starts again without it.
 */
export function useStartWithoutWhatsApp() {
  const client = useQueryClient();
  const start = useKeyedMutation((body: StartProfile, key) => startProfile(body, key), []);
  return {
    ...start,
    run: async (body: StartProfile) => {
      let attempt = body;
      for (;;) {
        try {
          const me = await start.run(attempt);
          client.setQueryData(queryKeys.me, me);
          return me;
        } catch (error) {
          // Each retry drops one field, so this stops after two at most.
          const retry = withoutRefusedField(attempt, error);
          if (!retry) throw error;
          attempt = retry;
        }
      }
    },
  };
}

export function useProfileSettings(enabled = true) {
  return useQuery({ queryKey: queryKeys.profileSettings, queryFn: fetchProfileSettings, enabled });
}

export function useUpdateProfile() {
  return useKeyedMutation((changes: ProfileChanges, key) => updateProfile(changes, key), [queryKeys.me, queryKeys.profileSettings]);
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
