import { api, unwrap } from '@/core/api/client';
import type { FixedPaymentChanges, NewFixed, NewIncome } from '@/core/api/types';

const headers = (key: string) => ({ 'Idempotency-Key': key });

export const fetchFixedPayments = () => unwrap(api.GET('/v1/me/fijos')).then((r) => r.fijos);

export const fetchIncomes = () => unwrap(api.GET('/v1/me/ingresos'));

export const createFixed = (body: NewFixed, key: string) => unwrap(api.POST('/v1/me/fijos', { body, headers: headers(key) }));

export const updateFixed = (id: number, body: FixedPaymentChanges, key: string) =>
  unwrap(api.PATCH('/v1/me/fijos/{fijo_id}', { params: { path: { fijo_id: id } }, body, headers: headers(key) }));

export const deleteFixed = (id: number, key: string) =>
  unwrap(api.DELETE('/v1/me/fijos/{fijo_id}', { params: { path: { fijo_id: id } }, headers: headers(key) }));

export function markFixedPaid(id: number, idempotencyKey: string) {
  return unwrap(
    api.POST('/v1/me/fijos/{fijo_id}/pagado', {
      params: { path: { fijo_id: id } },
      body: null,
      headers: headers(idempotencyKey),
    }),
  );
}

export const createIncome = (body: NewIncome, key: string) =>
  unwrap(api.POST('/v1/me/ingresos', { body, headers: { 'Idempotency-Key': key } }));
