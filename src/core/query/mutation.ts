import { useMutation, useQueryClient, type QueryKey } from '@tanstack/react-query';
import { useState } from 'react';

import { newIdempotencyKey } from '../api/client';
import { createAttemptKeys } from './attempts';

type Keyed<T> = { vars: T; key: string };

export function useKeyedMutation<TVars, TResult>(
  fn: (vars: TVars, idempotencyKey: string) => Promise<TResult>,
  invalidate: QueryKey[],
) {
  const client = useQueryClient();
  const [attempts] = useState(() => createAttemptKeys(newIdempotencyKey));
  const mutation = useMutation({
    mutationFn: ({ vars, key }: Keyed<TVars>) => fn(vars, key),
    onSuccess: (_result, { vars }) => {
      attempts.done(vars);
      return Promise.all(invalidate.map((queryKey) => client.invalidateQueries({ queryKey })));
    },
  });
  return { ...mutation, run: (vars: TVars) => mutation.mutateAsync({ vars, key: attempts.keyFor(vars) }) };
}
