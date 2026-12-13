import { api, unwrap } from '@/core/api/client';

export const fetchAccounts = () => unwrap(api.GET('/v1/me/cuentas')).then((r) => r.cuentas);
