import { router, useLocalSearchParams } from 'expo-router';
import { Alert } from 'react-native';

import { errorMessage } from '@/core/api/errors';
import { SheetMessage } from '@/design';
import { DebtDetail, useDebt, useDeleteDebt, useSettleDebt } from '@/features/debts';
import { formatMoney } from '@/lib/money';

export default function DebtSheet() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const debts = useDebt(Number(id));
  const settle = useSettleDebt();
  const remove = useDeleteDebt();
  const debt = debts.debt;
  const close = () => router.back();

  if (!debt) {
    return (
      <SheetMessage
        error={debts.error ? errorMessage(debts.error) : null}
        onRetry={debts.refetch}
        missing={debts.data && remove.isIdle && settle.isIdle ? 'No encontramos esa deuda' : undefined}
        onClose={close}
      />
    );
  }

  const pending = formatMoney(debt.pendiente);
  const confirmSettle = () =>
    Alert.alert('¿Ya se saldó?', `Anotamos ${pending} ${debt.direccion === 'me_deben' ? 'que ingresan a' : 'que salen de'} tu cuenta principal.`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Sí, ya está',
        onPress: () =>
          settle
            .run(debt.id)
            .then(close)
            .catch((error) => Alert.alert('No se pudo guardar', errorMessage(error))),
      },
    ]);

  const confirmDelete = () =>
    Alert.alert('¿Borrar esta deuda?', 'Si ya hubo abonos, se quedan en tus movimientos.', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Borrar',
        style: 'destructive',
        onPress: () =>
          remove
            .run(debt.id)
            .then(close)
            .catch((error) => Alert.alert('No se pudo borrar', errorMessage(error))),
      },
    ]);

  return (
    <DebtDetail
      debt={debt}
      settling={settle.isPending}
      deleting={remove.isPending}
      onPay={() => router.push({ pathname: '/abono', params: { kind: 'deuda', id: String(debt.id), title: debt.persona, subtitle: `Pendiente ${pending}` } })}
      onSettle={confirmSettle}
      onEdit={() => router.push({ pathname: '/deuda/[id]/editar', params: { id: String(debt.id) } })}
      onDelete={confirmDelete}
      onClose={close}
    />
  );
}
