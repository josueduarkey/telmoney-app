import { router, useLocalSearchParams } from 'expo-router';
import { Alert, View } from 'react-native';

import { errorMessage } from '@/core/api/errors';
import { colors, EmptyState, icons } from '@/design';
import { MovementDetail, useCachedMovement, useDeleteMovement } from '@/features/movements';

export default function MovementDetailSheet() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const movement = useCachedMovement(Number(id));
  const remove = useDeleteMovement();

  if (!movement) {
    return (
      <View style={{ padding: 24, backgroundColor: colors.surface }}>
        <EmptyState icon={icons.warning} title="No encontramos ese movimiento" action={{ label: 'Cerrar', onPress: () => router.back() }} />
      </View>
    );
  }

  const confirmDelete = () =>
    Alert.alert('¿Eliminar este movimiento?', 'Tus saldos se recalculan.', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: () =>
          remove
            .run(movement.id)
            .then(() => router.back())
            .catch((error) => Alert.alert('No se pudo eliminar', errorMessage(error))),
      },
    ]);

  return (
    <MovementDetail
      movement={movement}
      deleting={remove.isPending}
      onEdit={() => router.push({ pathname: '/movimiento/[id]/editar', params: { id: String(movement.id) } })}
      onDelete={confirmDelete}
      onClose={() => router.back()}
    />
  );
}
