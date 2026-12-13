import { api, unwrap } from '@/core/api/client';
import type { NewLimit } from '@/core/api/types';

const headers = (key: string) => ({ 'Idempotency-Key': key });

export const fetchLimits = () => unwrap(api.GET('/v1/me/limites')).then((r) => r.limites);

export const saveLimit = (body: NewLimit, key: string) => unwrap(api.PUT('/v1/me/limites', { body, headers: headers(key) }));

export const deleteLimit = (id: number, key: string) =>
  unwrap(api.DELETE('/v1/me/limites/{limite_id}', { params: { path: { limite_id: id } }, headers: headers(key) }));
