import { useQuery } from '@tanstack/react-query';

import type { NewLimit } from '@/core/api/types';
import { queryKeys } from '@/core/query/keys';
import { useKeyedMutation } from '@/core/query/mutation';

import { deleteLimit, fetchLimits, saveLimit } from './api';

export function useLimits() {
  return useQuery({ queryKey: queryKeys.limits, queryFn: fetchLimits });
}

export function useSaveLimit() {
  return useKeyedMutation((body: NewLimit, key) => saveLimit(body, key), [queryKeys.limits, queryKeys.me]);
}

export function useDeleteLimit() {
  return useKeyedMutation((id: number, key) => deleteLimit(id, key), [queryKeys.limits, queryKeys.me]);
}
