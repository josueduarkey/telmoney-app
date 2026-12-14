import { api, unwrap } from '@/core/api/client';
import type { CategoryChanges, NewCategory } from '@/core/api/types';

const headers = (key: string) => ({ 'Idempotency-Key': key });

export const fetchCategories = () => unwrap(api.GET('/v1/me/categorias')).then((r) => r.categorias);

export const createCategory = (body: NewCategory, key: string) => unwrap(api.POST('/v1/me/categorias', { body, headers: headers(key) }));

export const updateCategory = (id: number, body: CategoryChanges, key: string) =>
  unwrap(api.PATCH('/v1/me/categorias/{categoria_id}', { params: { path: { categoria_id: id } }, body, headers: headers(key) }));

export const deleteCategory = (id: number, key: string) =>
  unwrap(api.DELETE('/v1/me/categorias/{categoria_id}', { params: { path: { categoria_id: id } }, headers: headers(key) }));
