import { router, useLocalSearchParams } from 'expo-router';
import { Alert, View } from 'react-native';

import { errorMessage } from '@/core/api/errors';
import type { FixedPayment } from '@/core/api/types';
import { categoryLabel, colors, EmptyState, ErrorState, icons, LoadingState, spacing } from '@/design';
import { SubscriptionDetail, useDeleteFixed, useFixedPayment, useMarkFixedPaid } from '@/features/budget';
import { useCategories } from '@/features/categories';

function groupOf(item: FixedPayment, categories: { id: number; nombre: string }[]) {
  if (item.tipo === 'tarjeta') return 'Tarjeta';
  const found = categories.find((category) => category.id === item.id_categoria);
  return categoryLabel(found?.nombre) || 'Otros';
}

export default function SubscriptionSheet() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const fixed = useFixedPayment(Number(id));
  const categories = useCategories();
  const pay = useMarkFixedPaid();
  const remove = useDeleteFixed();
  const item = fixed.item;

  if (fixed.isPending) return <LoadingState />;
  if (fixed.error) {
    return (
      <View style={{ padding: spacing.xl, backgroundColor: colors.surface }}>
        <ErrorState message={errorMessage(fixed.error)} onRetry={fixed.refetch} />
      </View>
    );
  }
  if (!item) {
    return (
      <View style={{ padding: spacing.xl, backgroundColor: colors.surface }}>
        <EmptyState icon={icons.warning} title="No encontramos esa suscripción" action={{ label: 'Cerrar', onPress: () => router.back() }} />
      </View>
    );
  }

  const confirmPay = () =>
    Alert.alert(`¿Ya pagaste ${item.nombre}?`, 'Lo registramos como gasto de hoy.', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Ya pagué',
        onPress: () => pay.run(item.id).catch((error) => Alert.alert('No se pudo guardar', errorMessage(error))),
      },
    ]);

  const confirmRemove = () =>
    Alert.alert('¿Quitar de la lista?', 'Deja de avisarte. Lo que ya pagaste se queda en tus movimientos.', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Quitar',
        style: 'destructive',
        onPress: () =>
          remove
            .run(item.id)
            .then(() => router.back())
            .catch((error) => Alert.alert('No se pudo quitar', errorMessage(error))),
      },
    ]);

  return (
    <SubscriptionDetail
      item={item}
      group={groupOf(item, categories.all)}
      paying={pay.isPending}
      removing={remove.isPending}
      onPay={item.pagado_mes ? undefined : confirmPay}
      onEdit={item.tipo === 'tarjeta' ? undefined : () => router.push({ pathname: '/suscripcion/[id]/editar', params: { id: String(item.id) } })}
      onRemove={confirmRemove}
      onClose={() => router.back()}
    />
  );
}
