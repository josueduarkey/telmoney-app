import { router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';

import { colors, EmptyState, icons } from '@/design';
import { MovementForm } from '@/features/entry';
import { useCachedMovement, useUpdateMovement } from '@/features/movements';

export default function EditMovementSheet() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const movement = useCachedMovement(Number(id));
  const update = useUpdateMovement();

  if (!movement) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', backgroundColor: colors.surface }}>
        <EmptyState icon={icons.warning} title="No encontramos ese movimiento" action={{ label: 'Cerrar', onPress: () => router.back() }} />
      </View>
    );
  }

  return (
    <MovementForm
      title="Editar movimiento"
      initial={movement}
      busy={update.isPending}
      onSubmit={(changes) => update.run({ id: movement.id, changes: { ...changes, descripcion: changes.descripcion ?? '' } })}
      onClose={() => router.back()}
    />
  );
}
