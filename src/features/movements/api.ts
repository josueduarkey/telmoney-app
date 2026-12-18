import { api, unwrap } from '@/core/api/client';
import type { MovementChanges, MovementType, NewMovement } from '@/core/api/types';

export type MovementFilters = {
  from?: string;
  to?: string;
  type?: MovementType;
  categoryId?: number;
  accountId?: number;
  search?: string;
};

export const PAGE_SIZE = 50;

/** The most the API gives in one page. */
export const MAX_PAGE_SIZE = 200;

export function fetchMovements(filters: MovementFilters, before?: number, limit = PAGE_SIZE) {
  return unwrap(
    api.GET('/v1/me/movimientos', {
      params: {
        query: {
          limite: limit,
          antes: before,
          desde: filters.from,
          hasta: filters.to,
          tipo: filters.type,
          categoria: filters.categoryId,
          cuenta: filters.accountId,
          q: filters.search || undefined,
        },
      },
    }),
  );
}

export function createMovement(body: NewMovement, idempotencyKey: string) {
  return unwrap(api.POST('/v1/me/movimientos', { body, headers: { 'Idempotency-Key': idempotencyKey } }));
}

export function deleteMovement(id: number, idempotencyKey: string) {
  return unwrap(
    api.DELETE('/v1/me/movimientos/{mov_id}', {
      params: { path: { mov_id: id } },
      headers: { 'Idempotency-Key': idempotencyKey },
    }),
  );
}

export function updateMovement(id: number, body: MovementChanges, idempotencyKey: string) {
  return unwrap(
    api.PATCH('/v1/me/movimientos/{mov_id}', {
      params: { path: { mov_id: id } },
      body,
      headers: { 'Idempotency-Key': idempotencyKey },
    }),
  );
}
