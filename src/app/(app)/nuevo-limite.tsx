import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { Segmented, spacing } from '@/design';
import { useCategories } from '@/features/categories';
import { AmountSheet, CategoryPicker } from '@/features/entry';
import { useSaveLimit } from '@/features/limits';

type Period = 'semana' | 'mes';

const periods: { value: Period; label: string }[] = [
  { value: 'semana', label: 'Por semana' },
  { value: 'mes', label: 'Por mes' },
];

export default function NewLimitSheet() {
  const [period, setPeriod] = useState<Period>('semana');
  const [categoryId, setCategoryId] = useState<number | null>(null);
  const categories = useCategories();
  const save = useSaveLimit();
  return (
    <AmountSheet
      title="Nuevo límite"
      subtitle={categoryId == null ? 'Para todo tu gasto' : 'Para una categoría'}
      submitLabel="Guardar límite"
      busy={save.isPending}
      onSubmit={(amount) => save.run({ periodo: period, limite: amount, categoria_id: categoryId })}
      onClose={() => router.back()}
    >
      <Segmented options={periods} value={period} onChange={setPeriod} accessibilityLabel="Período" />
      <View style={{ marginHorizontal: -spacing.xl }}>
        <CategoryPicker
          categories={categories.expense}
          value={categoryId}
          onChange={(id) => setCategoryId((current) => (current === id ? null : id))}
        />
      </View>
    </AmountSheet>
  );
}
