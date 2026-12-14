import { request } from '@/core/api/client';

import type { AvailableToday } from './types';

export const fetchAvailable = () => request<{ hoy: AvailableToday | null }>('/me/disponible').then((r) => r.hoy);
