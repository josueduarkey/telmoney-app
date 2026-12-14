import { router } from 'expo-router';

import { GoalForm, useCreateGoal } from '@/features/goals';

export default function NewGoalSheet() {
  const create = useCreateGoal();
  return <GoalForm title="Nueva meta" submitLabel="Crear meta" busy={create.isPending} onSubmit={create.run} onClose={() => router.back()} />;
}
