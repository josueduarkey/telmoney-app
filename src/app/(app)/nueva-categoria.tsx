import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import type { CategoryKind } from '@/core/api/types';
import { Segmented } from '@/design';
import { CategoryForm, useCreateCategory } from '@/features/categories';

export default function NewCategorySheet() {
  const params = useLocalSearchParams<{ kind?: CategoryKind }>();
  const [kind, setKind] = useState<CategoryKind>(params.kind === 'income' ? 'income' : 'expense');
  const create = useCreateCategory();

  return (
    <CategoryForm
      title="Crear categoría"
      submitLabel="Crear"
      busy={create.isPending}
      header={
        <Segmented
          accessibilityLabel="Tipo de categoría"
          value={kind}
          onChange={setKind}
          options={[
            { value: 'expense', label: 'Gasto' },
            { value: 'income', label: 'Ingreso' },
          ]}
        />
      }
      onSubmit={(nombre) => create.run({ nombre, tipo: kind })}
      onClose={() => router.back()}
    />
  );
}
