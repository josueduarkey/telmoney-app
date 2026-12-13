import { useMutation, useQueryClient, type QueryKey } from '@tanstack/react-query';

import { newIdempotencyKey } from '../api/client';

type Keyed<T> = { vars: T; key: string };

export function useKeyedMutation<TVars, TResult>(
  fn: (vars: TVars, idempotencyKey: string) => Promise<TResult>,
  invalidate: QueryKey[],
) {
  const client = useQueryClient();
  const mutation = useMutation({
    mutationFn: ({ vars, key }: Keyed<TVars>) => fn(vars, key),
    onSuccess: () => Promise.all(invalidate.map((queryKey) => client.invalidateQueries({ queryKey }))),
  });
  return { ...mutation, run: (vars: TVars) => mutation.mutateAsync({ vars, key: newIdempotencyKey() }) };
}
