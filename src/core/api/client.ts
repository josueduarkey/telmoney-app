import { randomUUID } from 'expo-crypto';
import createClient, { type Middleware } from 'openapi-fetch';

import { getSessionToken } from '../auth/session-token';
import { env } from '../config/env';
import { ApiError } from './errors';
import type { paths } from './schema';

const WRITE_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

const session: Middleware = {
  async onRequest({ request }) {
    const token = await getSessionToken();
    if (token) request.headers.set('Authorization', `Bearer ${token}`);
    if (WRITE_METHODS.has(request.method) && !request.headers.has('Idempotency-Key')) {
      request.headers.set('Idempotency-Key', randomUUID());
    }
    return request;
  },
};

export const api = createClient<paths>({ baseUrl: env.apiUrl });
api.use(session);

type Result<T> = { data?: T; error?: unknown; response: Response };

export async function unwrap<T>(promise: Promise<Result<T>>): Promise<T> {
  const { data, error, response } = await promise;
  if (response.ok && data !== undefined) return data;
  const body = (error ?? {}) as { detail?: unknown; campo?: string };
  const detail = typeof body.detail === 'string' ? body.detail : 'Algo salió mal. Intenta de nuevo.';
  throw new ApiError(response.status, detail, body.campo);
}

export const newIdempotencyKey = () => randomUUID();
