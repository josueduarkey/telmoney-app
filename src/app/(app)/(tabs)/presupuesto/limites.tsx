import { router, Stack } from 'expo-router';
import { Alert } from 'react-native';

import { errorMessage } from '@/core/api/errors';
import type { Limit } from '@/core/api/types';
import { EmptyState, ErrorState, HeaderButton, icons, LoadingState, Screen } from '@/design';
import { LimitCard, useDeleteLimit, useLimits } from '@/features/limits';

const newLimit = () => router.push('/nuevo-limite');

export default function LimitsScreen() {
  const limits = useLimits();
  const remove = useDeleteLimit();
  const active = (limits.data ?? []).filter((limit) => limit.vigente);

  const openLimit = (limit: Limit) =>
    Alert.alert(limit.categoria ?? 'Todo el gasto', undefined, [
      {
        text: 'Quitar límite',
        style: 'destructive',
        onPress: () => remove.run(limit.id).catch((error) => Alert.alert('No se pudo quitar', errorMessage(error))),
      },
      { text: 'Cancelar', style: 'cancel' },
    ]);

  return (
    <>
      <Stack.Screen options={{ headerRight: () => <HeaderButton icon={icons.plus} label="Nuevo límite" onPress={newLimit} /> }} />
      <Screen refreshing={limits.isRefetching} onRefresh={limits.refetch}>
        {limits.isPending ? (
          <LoadingState />
        ) : limits.error ? (
          <ErrorState message={errorMessage(limits.error)} onRetry={limits.refetch} />
        ) : active.length ? (
          active.map((limit) => <LimitCard key={limit.id} limit={limit} onPress={() => openLimit(limit)} />)
        ) : (
          <EmptyState icon={icons.gauge} title="Sin límites" message="Ponle un tope a la semana o al mes y te avisamos cuando te acerques." action={{ label: 'Crear límite', onPress: newLimit }} />
        )}
      </Screen>
    </>
  );
}
