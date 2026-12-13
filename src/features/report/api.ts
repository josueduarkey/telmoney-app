import { request } from '@/core/api/client';

import type { Summary } from './types';

export const fetchSummary = (days: number) => request<Summary>(`/me/resumen?dias=${days}`);
