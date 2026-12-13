import { useQuery } from '@tanstack/react-query';

import type { NewGoal } from '@/core/api/types';
import { moneyKeys, queryKeys } from '@/core/query/keys';
import { useKeyedMutation } from '@/core/query/mutation';

import { contributeToGoal, createGoal, deleteGoal, fetchGoals } from './api';

export function useGoals() {
  return useQuery({ queryKey: queryKeys.goals, queryFn: fetchGoals });
}

export function useCreateGoal() {
  return useKeyedMutation((body: NewGoal, key) => createGoal(body, key), [queryKeys.goals]);
}

export function useContributeToGoal() {
  return useKeyedMutation(({ id, amount }: { id: number; amount: number }, key) => contributeToGoal(id, amount, key), moneyKeys);
}

export function useDeleteGoal() {
  return useKeyedMutation((id: number, key) => deleteGoal(id, key), [queryKeys.goals]);
}
