import { api, unwrap } from '@/core/api/client';
import type { AccountChanges, NewAccount } from '@/core/api/types';

const headers = (key: string) => ({ 'Idempotency-Key': key });

export const fetchAccounts = () => unwrap(api.GET('/v1/me/cuentas')).then((r) => r.cuentas);

export const createAccount = (body: NewAccount, key: string) =>
  unwrap(api.POST('/v1/me/cuentas', { body, headers: headers(key) }));

export const updateAccount = (id: number, body: AccountChanges, key: string) =>
  unwrap(api.PATCH('/v1/me/cuentas/{cuenta_id}', { params: { path: { cuenta_id: id } }, body, headers: headers(key) }));
