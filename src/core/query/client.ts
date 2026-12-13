import { QueryClient } from '@tanstack/react-query';

import { isApiError } from '../api/errors';

const shouldRetry = (failureCount: number, error: unknown) => {
  if (isApiError(error) && error.status < 500 && error.status !== 429) return false;
  return failureCount < 2;
};

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 30_000, retry: shouldRetry },
    mutations: { retry: shouldRetry },
  },
});
