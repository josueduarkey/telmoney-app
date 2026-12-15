import { router, Stack } from 'expo-router';

import { errorMessage } from '@/core/api/errors';
import { EmptyState, ErrorState, HeaderButton, icons, LoadingState, Screen } from '@/design';
import { GoalCard, useGoals } from '@/features/goals';

const newGoal = () => router.push('/nueva-meta');

const openGoal = (id: number) => router.push({ pathname: '/meta/[id]', params: { id: String(id) } });

export default function GoalsScreen() {
  const goals = useGoals();

  return (
    <>
      <Stack.Screen options={{ headerRight: () => <HeaderButton icon={icons.plus} label="Nueva meta" onPress={newGoal} /> }} />
      <Screen refreshing={goals.isRefetching} onRefresh={goals.refetch}>
        {goals.isPending ? (
          <LoadingState />
        ) : goals.error ? (
          <ErrorState message={errorMessage(goals.error)} onRetry={goals.refetch} />
        ) : goals.data.length ? (
          goals.data.map((goal) => <GoalCard key={goal.id} goal={goal} onPress={() => openGoal(goal.id)} />)
        ) : (
          <EmptyState icon={icons.target} title="Sin metas" message="Ponle nombre y monto a algo para lo que quieras ahorrar." action={{ label: 'Crear meta', onPress: newGoal }} />
        )}
      </Screen>
    </>
  );
}
