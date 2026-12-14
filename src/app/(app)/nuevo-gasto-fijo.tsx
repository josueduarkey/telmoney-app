import { router } from 'expo-router';

import { SubscriptionForm, useCreateFixed } from '@/features/budget';

export default function NewFixedExpenseSheet() {
  const create = useCreateFixed();
  return (
    <SubscriptionForm
      title="Gasto fijo"
      submitLabel="Guardar gasto fijo"
      namePlaceholder="Renta, luz, colegio"
      busy={create.isPending}
      onClose={() => router.back()}
      onSubmit={(draft) =>
        create.run({
          tipo: 'fijo',
          nombre: draft.nombre,
          monto: draft.monto,
          dia: draft.dia,
          cuenta_id: draft.cuenta_id,
          categoria_id: draft.categoria_id,
        })
      }
    />
  );
}
