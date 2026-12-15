import { router, useLocalSearchParams } from 'expo-router';
import { Alert } from 'react-native';

import { errorMessage } from '@/core/api/errors';
import { Button, categoryLabel, SheetMessage } from '@/design';
import { CategoryForm, useCategory, useDeleteCategory, useUpdateCategory } from '@/features/categories';
import { updateFeedFilters, useFeedFilters } from '@/features/movements';

export default function EditCategorySheet() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const categories = useCategory(Number(id));
  const filters = useFeedFilters();
  const update = useUpdateCategory();
  const remove = useDeleteCategory();
  const category = categories.category;
  const close = () => router.back();

  if (!category) {
    return (
      <SheetMessage
        error={categories.error ? errorMessage(categories.error) : null}
        onRetry={categories.refetch}
        missing={categories.data && remove.isIdle ? 'No encontramos esa categoría' : undefined}
        onClose={close}
      />
    );
  }

  const deleteIt = async () => {
    try {
      await remove.run(category.id);
      if (filters.categoryId === category.id) updateFeedFilters({ categoryId: undefined });
      close();
    } catch (error) {
      Alert.alert('No se pudo borrar', errorMessage(error));
    }
  };

  const confirmDelete = () =>
    Alert.alert(`¿Borrar «${categoryLabel(category.nombre)}»?`, 'Sus movimientos, gastos fijos e ingresos pasan a «Otros». No se puede deshacer.', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Borrar', style: 'destructive', onPress: deleteIt },
    ]);

  return (
    <CategoryForm
      title="Editar categoría"
      submitLabel="Guardar"
      initialName={category.nombre}
      busy={update.isPending}
      footer={<Button label="Borrar categoría" variant="dangerText" loading={remove.isPending} onPress={confirmDelete} />}
      onSubmit={async (nombre) => {
        if (nombre !== category.nombre) await update.run({ id: category.id, changes: { nombre } });
      }}
      onClose={close}
    />
  );
}
