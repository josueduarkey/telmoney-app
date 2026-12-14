import { request } from '@/core/api/client';

import type { Score } from './types';

export const fetchScore = () => request<Score>('/me/puntaje');
