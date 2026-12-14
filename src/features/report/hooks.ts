import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '@/core/query/keys';
import { useKeyedMutation } from '@/core/query/mutation';

import { fetchSummary, sendTestReport } from './api';
import { weeklyReport } from './weekly';

export function useWeeklyReport() {
  const twoWeeks = useQuery({ queryKey: queryKeys.summary(14), queryFn: () => fetchSummary(14) });
  const lastWeek = useQuery({ queryKey: queryKeys.summary(7), queryFn: () => fetchSummary(7) });
  return {
    report: twoWeeks.data && lastWeek.data ? weeklyReport(twoWeeks.data, lastWeek.data) : undefined,
    income: lastWeek.data?.ingresos ?? 0,
    isPending: twoWeeks.isPending || lastWeek.isPending,
    error: twoWeeks.error ?? lastWeek.error,
    isRefetching: twoWeeks.isRefetching || lastWeek.isRefetching,
    refetch: () => Promise.all([twoWeeks.refetch(), lastWeek.refetch()]),
  };
}

export function useSendTestReport() {
  return useKeyedMutation((_: null, key) => sendTestReport(key), []);
}
