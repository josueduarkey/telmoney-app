import type { Goal } from '@/core/api/types';

export function goalProgress(goal: Pick<Goal, 'meta' | 'actual'>) {
  if (goal.meta <= 0) return 1;
  return Math.min(Math.max(goal.actual / goal.meta, 0), 1);
}
