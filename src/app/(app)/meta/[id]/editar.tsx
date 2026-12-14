import { router, useLocalSearchParams } from 'expo-router';

import { errorMessage } from '@/core/api/errors';
import { SheetMessage } from '@/design';
import { goalChanges, GoalForm, useGoal, useUpdateGoal } from '@/features/goals';

export default function EditGoalSheet() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const goals = useGoal(Number(id));
  const update = useUpdateGoal();
  const goal = goals.goal;
  const close = () => router.back();

  if (!goal) {
    return (
      <SheetMessage
        error={goals.error ? errorMessage(goals.error) : null}
        onRetry={goals.refetch}
        missing={goals.data ? 'No encontramos esa meta' : undefined}
        onClose={close}
      />
    );
  }

  return (
    <GoalForm
      title="Editar meta"
      submitLabel="Guardar"
      initial={goal}
      busy={update.isPending}
      onSubmit={async (draft) => {
        const changes = goalChanges(goal, draft);
        if (changes) await update.run({ id: goal.id, changes });
      }}
      onClose={close}
    />
  );
}
