import { router } from 'expo-router';
import { useState } from 'react';

import { Field } from '@/design';
import { AmountSheet } from '@/features/entry';
import { useCreateGoal } from '@/features/goals';

export default function NewGoalSheet() {
  const [name, setName] = useState('');
  const create = useCreateGoal();
  return (
    <AmountSheet
      title="Nueva meta"
      subtitle="¿Cuánto quieres juntar?"
      submitLabel="Crear meta"
      canSubmit={name.trim().length > 0}
      busy={create.isPending}
      onSubmit={(amount) => create.run({ nombre: name.trim(), meta: amount })}
      onClose={() => router.back()}
    >
      <Field label="Para qué ahorras" value={name} onChangeText={setName} placeholder="Moto, viaje, emergencias" maxLength={40} />
    </AmountSheet>
  );
}
