import { useState } from 'react';

import type { Movement, MovementType, NewMovement } from '@/core/api/types';

const asType = (value: string | undefined): MovementType =>
  value === 'income' || value === 'transfer' ? value : 'expense';

export function useEntryForm(initial?: Movement) {
  const [type, setType] = useState<MovementType>(asType(initial?.tipo));
  const [categoryId, setCategoryId] = useState<number | null>(initial?.id_categoria ?? null);
  const [accountId, setAccountId] = useState<number | null>(initial?.id_cuenta ?? null);
  const [toAccountId, setToAccountId] = useState<number | null>(initial?.id_a_cuenta ?? null);
  const [description, setDescription] = useState(initial?.descripcion ?? '');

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
  });

  const canSave = (amount: number) => amount > 0 && (type !== 'transfer' || (accountId != null && toAccountId != null));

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
    build,
    canSave,
  };
}
