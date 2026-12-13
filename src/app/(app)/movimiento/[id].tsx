import { router, useLocalSearchParams } from 'expo-router';
import { Alert, View } from 'react-native';

import { errorMessage } from '@/core/api/errors';
import { colors, EmptyState, icons } from '@/design';
import { MovementForm } from '@/features/entry';
import { useCachedMovement, useDeleteMovement, useUpdateMovement } from '@/features/movements';

export default function EditMovementSheet() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const movement = useCachedMovement(Number(id));
  const update = useUpdateMovement();
  const remove = useDeleteMovement();

  if (!movement) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', backgroundColor: colors.surface }}>
        <EmptyState icon={icons.warning} title="No encontramos ese movimiento" action={{ label: 'Cerrar', onPress: () => router.back() }} />
      </View>
    );
  }

  const confirmDelete = () =>
    Alert.alert('¿Borrar este movimiento?', 'Tus saldos se recalculan.', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Borrar',
        style: 'destructive',
        onPress: () =>
          remove
            .run(movement.id)
            .then(() => router.back())
            .catch((error) => Alert.alert('No se pudo borrar', errorMessage(error))),
      },
    ]);

  return (
    <MovementForm
      title="Editar"
      initial={movement}
      busy={update.isPending}
      onSubmit={(changes) => update.run({ id: movement.id, changes: { ...changes, descripcion: changes.descripcion ?? '' } })}
      onClose={() => router.back()}
      onDelete={confirmDelete}
    />
  );
}
