import { api, unwrap } from '@/core/api/client';
import type { NewAccount } from '@/core/api/types';

export const fetchAccounts = () => unwrap(api.GET('/v1/me/cuentas')).then((r) => r.cuentas);

export const createAccount = (body: NewAccount, key: string) =>
  unwrap(api.POST('/v1/me/cuentas', { body, headers: { 'Idempotency-Key': key } }));
