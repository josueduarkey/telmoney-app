import type { Debt, DebtChanges } from '@/core/api/types';

export type DebtDraft = { persona: string; monto: number; descripcion: string; vence: string | null };

/** Only what changed: the server rejects an empty edit. An empty note clears it. */
export function debtChanges(debt: Pick<Debt, 'persona' | 'monto' | 'descripcion' | 'vence'>, draft: DebtDraft): DebtChanges | null {
  const changes: DebtChanges = {};
  if (draft.persona !== debt.persona) changes.persona = draft.persona;
  if (draft.monto !== debt.monto) changes.monto = draft.monto;
  if (draft.descripcion !== (debt.descripcion ?? '')) changes.descripcion = draft.descripcion;
  if (draft.vence !== (debt.vence?.slice(0, 10) ?? null)) changes.vence = draft.vence;
  return Object.keys(changes).length ? changes : null;
}
