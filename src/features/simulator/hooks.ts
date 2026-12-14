import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '@/core/query/keys';

import { fetchAvailable } from './api';

export function useAvailableToday() {
  return useQuery({ queryKey: queryKeys.available, queryFn: fetchAvailable });
}
