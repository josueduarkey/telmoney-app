import type { Limit } from '@/core/api/types';

export type LimitUsage = { cap: number; spent: number; left: number; ratio: number; over: boolean };

export function limitUsage(limit: Pick<Limit, 'limite' | 'limite_del_tramo' | 'gastado'>): LimitUsage {
  const cap = limit.limite_del_tramo ?? limit.limite;
  const spent = limit.gastado ?? 0;
  return { cap, spent, left: cap - spent, ratio: cap > 0 ? spent / cap : 1, over: spent > cap };
}
