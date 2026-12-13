import { useQuery } from '@tanstack/react-query';

import type { Category } from '@/core/api/types';
import { queryKeys } from '@/core/query/keys';

import { fetchCategories } from './api';

const isIncome = (c: Category) => /income|ingreso/i.test(c.tipo);

export function useCategories() {
  const query = useQuery({ queryKey: queryKeys.categories, queryFn: fetchCategories, staleTime: 5 * 60_000 });
  const all = query.data ?? [];
  return { ...query, all, expense: all.filter((c) => !isIncome(c)), income: all.filter(isIncome) };
}
