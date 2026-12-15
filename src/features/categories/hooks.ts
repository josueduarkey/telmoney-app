import { useQuery } from '@tanstack/react-query';

import type { Category, CategoryChanges, NewCategory } from '@/core/api/types';
import { moneyKeys, queryKeys } from '@/core/query/keys';
import { useKeyedMutation } from '@/core/query/mutation';

import { createCategory, deleteCategory, fetchCategories, updateCategory } from './api';

const isIncome = (c: Category) => /income|ingreso/i.test(c.tipo);

export function useCategories() {
  const query = useQuery({ queryKey: queryKeys.categories, queryFn: fetchCategories, staleTime: 5 * 60_000 });
  const all = query.data ?? [];
  return { ...query, all, expense: all.filter((c) => !isIncome(c)), income: all.filter(isIncome) };
}

export function useCategory(id: number) {
  const query = useCategories();
  return { ...query, category: query.all.find((item) => item.id === id) };
}

/** Movements, fixed payments, incomes and limits carry the name of their category. */
const namedKeys = [queryKeys.categories, queryKeys.incomes, ...moneyKeys];

export function useCreateCategory() {
  return useKeyedMutation((body: NewCategory, key) => createCategory(body, key), [queryKeys.categories]);
}

export function useUpdateCategory() {
  return useKeyedMutation(({ id, changes }: { id: number; changes: CategoryChanges }, key) => updateCategory(id, changes, key), namedKeys);
}

export function useDeleteCategory() {
  return useKeyedMutation((id: number, key) => deleteCategory(id, key), namedKeys);
}
