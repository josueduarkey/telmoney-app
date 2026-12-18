import { request } from '@/core/api/client';

import type { LinkCode, LinkedProfile, Me, ProfileChanges, ProfileSettings, StartProfile } from './types';

export const fetchMe = () => request<Me>('/me');

export const fetchProfileSettings = () => request<{ perfil: ProfileSettings }>('/me/perfil').then((r) => r.perfil);

export const updateProfile = (changes: ProfileChanges, key: string) =>
  request<{ perfil: ProfileSettings }>('/me/perfil', {
    method: 'PATCH',
    body: JSON.stringify(changes),
    headers: { 'Idempotency-Key': key },
  });

/** Creates the profile of this sign-in without WhatsApp. If it already has one, the server returns it unchanged. */
export const startProfile = (body: StartProfile, key: string) =>
  request<LinkedProfile>('/me/empezar', {
    method: 'POST',
    body: JSON.stringify(body),
    headers: { 'Idempotency-Key': key },
  });

export const requestLinkCode = () => request<LinkCode>('/me/vincular', { method: 'POST' });

export const unlinkWhatsApp = () => request<{ ok: boolean }>('/me/vincular', { method: 'DELETE' });
