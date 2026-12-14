import { router } from 'expo-router';

import { MovementForm } from '@/features/entry';
import { useCreateMovement } from '@/features/movements';

export default function EntrySheet() {
  const create = useCreateMovement();
  return <MovementForm title="¿Qué vas a anotar?" busy={create.isPending} onSubmit={create.run} onClose={() => router.back()} />;
}
