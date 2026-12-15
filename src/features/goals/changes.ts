import type { Goal, GoalChanges } from '@/core/api/types';

export type GoalDraft = { nombre: string; meta: number; fecha: string | null };

/** Only what changed: the server rejects an empty edit, and a past date that was already there. */
export function goalChanges(goal: Pick<Goal, 'nombre' | 'meta' | 'fecha'>, draft: GoalDraft): GoalChanges | null {
  const changes: GoalChanges = {};
  if (draft.nombre !== goal.nombre) changes.nombre = draft.nombre;
  if (draft.meta !== goal.meta) changes.meta = draft.meta;
  if (draft.fecha !== goal.fecha) changes.fecha = draft.fecha;
  return Object.keys(changes).length ? changes : null;
}
