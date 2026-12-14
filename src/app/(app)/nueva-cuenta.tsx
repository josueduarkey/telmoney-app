import { router } from 'expo-router';
import { useState } from 'react';

import type { NewAccount } from '@/core/api/types';
import { Field, Segmented } from '@/design';
import { useCreateAccount } from '@/features/accounts';
import { AmountSheet } from '@/features/entry';

type Kind = NonNullable<NewAccount['tipo']>;

const kinds: { value: Kind; label: string }[] = [
  { value: 'bank', label: 'Banco' },
  { value: 'cash', label: 'Efectivo' },
  { value: 'card', label: 'Tarjeta' },
  { value: 'wallet', label: 'Billetera' },
];

export default function NewAccountSheet() {
  const [name, setName] = useState('');
  const [kind, setKind] = useState<Kind>('bank');
  const create = useCreateAccount();
  return (
    <AmountSheet
      title="Nueva cuenta"
      subtitle="¿Cuánto tienes ahí ahora?"
      submitLabel="Agregar cuenta"
      allowZero
      canSubmit={name.trim().length > 0}
      busy={create.isPending}
      onSubmit={(amount) => create.run({ nombre: name.trim(), tipo: kind, saldo: amount })}
      onClose={() => router.back()}
    >
      <Field label="Nombre" value={name} onChangeText={setName} placeholder="Agrícola, Cuscatlán, Efectivo" maxLength={30} />
      <Segmented options={kinds} value={kind} onChange={setKind} accessibilityLabel="Tipo de cuenta" />
    </AmountSheet>
  );
}
