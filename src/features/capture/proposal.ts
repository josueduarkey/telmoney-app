import type { MovementType, NewMovement } from '@/core/api/types';
import type { EntryDraft } from '@/features/entry';

/** What the bot understood, with the same meaning as a new movement. Nothing is saved until the person confirms. */
export type Proposal = {
  tipo: MovementType;
  monto: number | null;
  descripcion?: string | null;
  categoria_id?: number | null;
  cuenta_id?: number | null;
  a_cuenta_id?: number | null;
  fecha?: string | null;
};

export function toNewMovement(proposal: Proposal): NewMovement | null {
  if (!proposal.monto) return null;
  return {
    tipo: proposal.tipo,
    monto: proposal.monto,
    descripcion: proposal.descripcion || undefined,
    categoria_id: proposal.tipo === 'transfer' ? null : (proposal.categoria_id ?? null),
    cuenta_id: proposal.cuenta_id ?? null,
    a_cuenta_id: proposal.tipo === 'transfer' ? (proposal.a_cuenta_id ?? null) : null,
    ...(proposal.fecha ? { fecha: proposal.fecha } : {}),
  };
}

export function toEntryDraft(proposal: Proposal): EntryDraft {
  return {
    tipo: proposal.tipo,
    monto: proposal.monto ?? 0,
    descripcion: proposal.descripcion ?? null,
    id_categoria: proposal.categoria_id ?? null,
    id_cuenta: proposal.cuenta_id ?? null,
    id_a_cuenta: proposal.a_cuenta_id ?? null,
    fecha: proposal.fecha ?? '',
  };
}
