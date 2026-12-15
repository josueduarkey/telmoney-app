import { request } from '@/core/api/client';

import type { LinkCode, Me, ProfileChanges, ProfileSettings } from './types';

export const fetchMe = () => request<Me>('/me');

export const fetchProfileSettings = () => request<{ perfil: ProfileSettings }>('/me/perfil').then((r) => r.perfil);

export const updateProfile = (changes: ProfileChanges, key: string) =>
  request<{ perfil: ProfileSettings }>('/me/perfil', {
    method: 'PATCH',
    body: JSON.stringify(changes),
    headers: { 'Idempotency-Key': key },
  });

export const requestLinkCode = () => request<LinkCode>('/me/vincular', { method: 'POST' });

export const unlinkWhatsApp = () => request<{ ok: boolean }>('/me/vincular', { method: 'DELETE' });
