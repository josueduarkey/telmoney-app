import { api, unwrap } from '@/core/api/client';
import type { DebtChanges, NewDebt } from '@/core/api/types';

const headers = (key: string) => ({ 'Idempotency-Key': key });

export const fetchDebts = () => unwrap(api.GET('/v1/me/deudas'));

export const createDebt = (body: NewDebt, key: string) => unwrap(api.POST('/v1/me/deudas', { body, headers: headers(key) }));

export const updateDebt = (id: number, body: DebtChanges, key: string) =>
  unwrap(api.PATCH('/v1/me/deudas/{deuda_id}', { params: { path: { deuda_id: id } }, body, headers: headers(key) }));

export const deleteDebt = (id: number, key: string) =>
  unwrap(api.DELETE('/v1/me/deudas/{deuda_id}', { params: { path: { deuda_id: id } }, headers: headers(key) }));

export const payDebt = (id: number, amount: number, key: string) =>
  unwrap(api.POST('/v1/me/deudas/{deuda_id}/abono', { params: { path: { deuda_id: id } }, body: { monto: amount }, headers: headers(key) }));

export const settleDebt = (id: number, key: string) =>
  unwrap(api.POST('/v1/me/deudas/{deuda_id}/saldar', { params: { path: { deuda_id: id } }, body: null, headers: headers(key) }));
