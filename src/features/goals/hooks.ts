import { useQuery } from '@tanstack/react-query';

import type { GoalChanges, NewGoal } from '@/core/api/types';
import { moneyKeys, queryKeys } from '@/core/query/keys';
import { useKeyedMutation } from '@/core/query/mutation';

import { contributeToGoal, createGoal, deleteGoal, fetchGoals, updateGoal } from './api';

export function useGoals() {
  return useQuery({ queryKey: queryKeys.goals, queryFn: fetchGoals });
}

export function useGoal(id: number) {
  const query = useGoals();
  return { ...query, goal: query.data?.find((item) => item.id === id) };
}

export function useUpdateGoal() {
  return useKeyedMutation(({ id, changes }: { id: number; changes: GoalChanges }, key) => updateGoal(id, changes, key), moneyKeys);
}

export function useCreateGoal() {
  return useKeyedMutation((body: NewGoal, key) => createGoal(body, key), [queryKeys.goals]);
}

export function useContributeToGoal() {
  return useKeyedMutation(({ id, amount, overGoal = false }: { id: number; amount: number; overGoal?: boolean }, key) => contributeToGoal(id, amount, overGoal, key), moneyKeys);
}

export function useDeleteGoal() {
  return useKeyedMutation((id: number, key) => deleteGoal(id, key), moneyKeys);
}
