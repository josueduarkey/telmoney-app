import { api, unwrap } from '@/core/api/client';
import type { NewIncome } from '@/core/api/types';

export const fetchFixedPayments = () => unwrap(api.GET('/v1/me/fijos')).then((r) => r.fijos);

export const fetchIncomes = () => unwrap(api.GET('/v1/me/ingresos'));

export function markFixedPaid(id: number, idempotencyKey: string) {
  return unwrap(
    api.POST('/v1/me/fijos/{fijo_id}/pagado', {
      params: { path: { fijo_id: id } },
      body: null,
      headers: { 'Idempotency-Key': idempotencyKey },
    }),
  );
}

export const createIncome = (body: NewIncome, key: string) =>
  unwrap(api.POST('/v1/me/ingresos', { body, headers: { 'Idempotency-Key': key } }));
