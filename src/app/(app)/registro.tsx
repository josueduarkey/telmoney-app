import { router } from 'expo-router';
import { useState } from 'react';

import { MovementForm, takeEntryDraft } from '@/features/entry';
import { useCreateMovement } from '@/features/movements';

export default function EntrySheet() {
  const create = useCreateMovement();
  // A proposal from the voice or a receipt, when the person chose to fix it by hand.
  const [draft] = useState(takeEntryDraft);
  return <MovementForm title="¿Qué vas a anotar?" initial={draft ?? undefined} busy={create.isPending} onSubmit={create.run} onClose={() => router.back()} />;
}
