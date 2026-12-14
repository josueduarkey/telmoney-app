import { router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';

import { errorMessage } from '@/core/api/errors';
import { colors, EmptyState, ErrorState, icons, LoadingState, spacing } from '@/design';
import { SubscriptionForm, useFixedPayment, useUpdateFixed } from '@/features/budget';
import { toCents } from '@/lib/money';

export default function EditSubscriptionSheet() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const fixed = useFixedPayment(Number(id));
  const update = useUpdateFixed();
  const item = fixed.item;

  if (fixed.isPending) return <LoadingState />;
  if (fixed.error) {
    return (
      <View style={{ padding: spacing.xl, backgroundColor: colors.surface }}>
        <ErrorState message={errorMessage(fixed.error)} onRetry={fixed.refetch} />
      </View>
    );
  }
  if (!item || item.tipo === 'tarjeta') {
    return (
      <View style={{ padding: spacing.xl, backgroundColor: colors.surface }}>
        <EmptyState
          icon={icons.warning}
          title={item ? 'Esta fecha se edita en la tarjeta' : 'No encontramos esa suscripción'}
          action={{ label: 'Cerrar', onPress: () => router.back() }}
        />
      </View>
    );
  }

  return (
    <SubscriptionForm
      title="Editar suscripción"
      submitLabel="Guardar"
      busy={update.isPending}
      initial={{
        name: item.nombre,
        cents: item.monto == null ? 0 : toCents(item.monto),
        day: String(item.dia),
        accountId: item.id_cuenta,
        categoryId: item.id_categoria,
      }}
      onClose={() => router.back()}
      onSubmit={(draft) =>
        update.run({
          id: item.id,
          changes: {
            nombre: draft.nombre,
            monto: draft.monto,
            dia: draft.dia,
            cuenta_id: draft.cuenta_id,
            categoria_id: draft.categoria_id,
          },
        })
      }
    />
  );
}
