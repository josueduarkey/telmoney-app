import { api, unwrap } from '@/core/api/client';

export const fetchCategories = () => unwrap(api.GET('/v1/me/categorias')).then((r) => r.categorias);
