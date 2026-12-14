import { api, unwrap } from '@/core/api/client';
import type { GoalChanges, NewGoal } from '@/core/api/types';

const headers = (key: string) => ({ 'Idempotency-Key': key });

export const fetchGoals = () => unwrap(api.GET('/v1/me/metas')).then((r) => r.metas);

export const createGoal = (body: NewGoal, key: string) => unwrap(api.POST('/v1/me/metas', { body, headers: headers(key) }));

export const updateGoal = (id: number, body: GoalChanges, key: string) =>
  unwrap(api.PATCH('/v1/me/metas/{meta_id}', { params: { path: { meta_id: id } }, body, headers: headers(key) }));

export const contributeToGoal = (id: number, amount: number, overGoal: boolean, key: string) =>
  unwrap(
    api.POST('/v1/me/metas/{meta_id}/abono', {
      params: { path: { meta_id: id } },
      body: overGoal ? { monto: amount, confirmar: true } : { monto: amount },
      headers: headers(key),
    }),
  );

export const deleteGoal = (id: number, key: string) =>
  unwrap(api.DELETE('/v1/me/metas/{meta_id}', { params: { path: { meta_id: id } }, headers: headers(key) }));
