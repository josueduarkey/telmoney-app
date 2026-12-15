import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '@/core/query/keys';

import { fetchScore } from './api';

export function useScore() {
  return useQuery({ queryKey: queryKeys.score, queryFn: fetchScore });
}
