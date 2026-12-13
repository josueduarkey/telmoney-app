import { request } from '@/core/api/client';

import type { LinkCode, Me } from './types';

export const fetchMe = () => request<Me>('/me');

export const requestLinkCode = () => request<LinkCode>('/me/vincular', { method: 'POST' });

export const unlinkWhatsApp = () => request<{ ok: boolean }>('/me/vincular', { method: 'DELETE' });
