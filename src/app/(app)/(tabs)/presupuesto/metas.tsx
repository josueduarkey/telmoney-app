import { router, Stack } from 'expo-router';
import { Alert } from 'react-native';

import { errorMessage } from '@/core/api/errors';
import type { Goal } from '@/core/api/types';
import { EmptyState, ErrorState, HeaderButton, icons, LoadingState, Screen } from '@/design';
import { GoalCard, useDeleteGoal, useGoals } from '@/features/goals';
import { formatMoney } from '@/lib/money';

const newGoal = () => router.push('/nueva-meta');

export default function GoalsScreen() {
  const goals = useGoals();
  const remove = useDeleteGoal();

  const openGoal = (goal: Goal) =>
    Alert.alert(goal.nombre, `${formatMoney(goal.actual)} de ${formatMoney(goal.meta)}`, [
      {
        text: 'Abonar',
        onPress: () => router.push({ pathname: '/abono', params: { kind: 'meta', id: String(goal.id), title: goal.nombre, subtitle: 'Abonar a la meta' } }),
      },
      {
        text: 'Borrar meta',
        style: 'destructive',
        onPress: () => remove.run(goal.id).catch((error) => Alert.alert('No se pudo borrar', errorMessage(error))),
      },
      { text: 'Cancelar', style: 'cancel' },
    ]);

  return (
    <>
      <Stack.Screen options={{ headerRight: () => <HeaderButton icon={icons.plus} label="Nueva meta" onPress={newGoal} /> }} />
      <Screen refreshing={goals.isRefetching} onRefresh={goals.refetch}>
        {goals.isPending ? (
          <LoadingState />
        ) : goals.error ? (
          <ErrorState message={errorMessage(goals.error)} onRetry={goals.refetch} />
        ) : goals.data.length ? (
          goals.data.map((goal) => <GoalCard key={goal.id} goal={goal} onPress={() => openGoal(goal)} />)
        ) : (
          <EmptyState icon={icons.target} title="Sin metas" message="Ponle nombre y monto a algo para lo que quieras ahorrar." action={{ label: 'Crear meta', onPress: newGoal }} />
        )}
      </Screen>
    </>
  );
}
