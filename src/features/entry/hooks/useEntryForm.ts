import { useState } from 'react';

import type { MovementType, NewMovement } from '@/core/api/types';

export function useEntryForm() {
  const [type, setType] = useState<MovementType>('expense');
  const [categoryId, setCategoryId] = useState<number | null>(null);
  const [accountId, setAccountId] = useState<number | null>(null);
  const [toAccountId, setToAccountId] = useState<number | null>(null);
  const [description, setDescription] = useState('');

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
