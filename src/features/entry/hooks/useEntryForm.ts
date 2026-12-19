import { useState } from 'react';

import type { Movement, MovementType, NewMovement } from '@/core/api/types';
import { toISODate } from '@/lib/dates';

const asType = (value: string | undefined): MovementType =>
  value === 'income' || value === 'transfer' ? value : 'expense';

/** What a new entry can start with, as when the voice or a receipt proposed it. */
export type EntryDraft = Pick<Movement, 'tipo' | 'monto' | 'id_categoria' | 'id_cuenta' | 'id_a_cuenta' | 'descripcion' | 'fecha'>;

const isSaved = (initial: EntryDraft | Movement | undefined): initial is Movement => !!initial && 'id' in initial;

export function useEntryForm(initial?: EntryDraft | Movement) {
  const today = toISODate(new Date());
  const [type, setType] = useState<MovementType>(asType(initial?.tipo));
  const [categoryId, setCategoryId] = useState<number | null>(initial?.id_categoria ?? null);
  const [accountId, setAccountId] = useState<number | null>(initial?.id_cuenta ?? null);
  const [toAccountId, setToAccountId] = useState<number | null>(initial?.id_a_cuenta ?? null);
  const [description, setDescription] = useState(initial?.descripcion ?? '');
  const initialDate = initial?.fecha?.slice(0, 10) || today;
  const [date, setDate] = useState(initialDate);

  const changeType = (next: MovementType) => {
    setType(next);
    setCategoryId(null);
    setToAccountId(null);
  };

  const build = (amount: number): NewMovement => ({
    tipo: type,
    monto: amount,
    descripcion: description.trim() || undefined,
    categoria_id: type === 'transfer' ? null : categoryId,
    cuenta_id: accountId,
    a_cuenta_id: type === 'transfer' ? toAccountId : null,
    // Editing keeps the saved time unless the day changes; a new entry only sends a day that is not today.
    ...((isSaved(initial) ? date !== initialDate : date !== today) ? { fecha: date } : {}),
  });


  return {
    type,
    changeType,
    categoryId,
    setCategoryId,
    accountId,
    setAccountId,
    toAccountId,
    setToAccountId,
    description,
    setDescription,
    date,
    setDate,
    build,
  };
}
