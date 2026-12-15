import { router, useLocalSearchParams } from 'expo-router';
import { Alert } from 'react-native';

import { errorMessage } from '@/core/api/errors';
import { SheetMessage } from '@/design';
import { GoalDetail, useDeleteGoal, useGoal } from '@/features/goals';

export default function GoalSheet() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const goals = useGoal(Number(id));
  const remove = useDeleteGoal();
  const goal = goals.goal;
  const close = () => router.back();

  if (!goal) {
    return (
      <SheetMessage
        error={goals.error ? errorMessage(goals.error) : null}
        onRetry={goals.refetch}
        missing={goals.data && remove.isIdle ? 'No encontramos esa meta' : undefined}
        onClose={close}
      />
    );
  }

  const confirmDelete = () =>
    Alert.alert(`¿Borrar la meta «${goal.nombre}»?`, 'Lo que ya abonaste se queda en tu historial.', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Borrar',
        style: 'destructive',
        onPress: () =>
          remove
            .run(goal.id)
            .then(close)
            .catch((error) => Alert.alert('No se pudo borrar', errorMessage(error))),
      },
    ]);

  return (
    <GoalDetail
      goal={goal}
      deleting={remove.isPending}
      onContribute={() => router.push({ pathname: '/abono', params: { kind: 'meta', id: String(goal.id), title: goal.nombre, subtitle: 'Abonar a la meta' } })}
      onEdit={() => router.push({ pathname: '/meta/[id]/editar', params: { id: String(goal.id) } })}
      onDelete={confirmDelete}
      onClose={close}
    />
  );
}
