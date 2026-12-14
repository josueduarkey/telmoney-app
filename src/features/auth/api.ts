import { api, newIdempotencyKey, unwrap } from '@/core/api/client';

/** Erases the person and everything they own on the server. Repeating it is safe: it answers 200 with `borrados: false`. */
export const deleteServerData = () => unwrap(api.DELETE('/v1/me/cuenta', { headers: { 'Idempotency-Key': newIdempotencyKey() } }));
