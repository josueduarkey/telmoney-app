import { router, Stack } from 'expo-router';
import { Alert, View } from 'react-native';

import { errorMessage } from '@/core/api/errors';
import type { Debt } from '@/core/api/types';
import { Card, colors, EmptyState, ErrorState, HeaderButton, icons, ListGroup, LoadingState, Money, Screen, SectionHeader, spacing, Text } from '@/design';
import { DebtRow, useDebts, useSettleDebt } from '@/features/debts';
import { formatMoney } from '@/lib/money';

const newDebt = () => router.push('/nueva-deuda');

function DebtList({ title, debts, onPress }: { title: string; debts: Debt[]; onPress: (debt: Debt) => void }) {
  if (!debts.length) return null;
  return (
    <View style={{ gap: spacing.md }}>
      <SectionHeader title={title} overline />
      <ListGroup>
        {debts.map((debt, index) => (
          <DebtRow key={debt.id} debt={debt} first={index === 0} onPress={() => onPress(debt)} />
        ))}
      </ListGroup>
    </View>
  );
}

export default function DebtsScreen() {
  const debts = useDebts();
  const settle = useSettleDebt();

  const openDebt = (debt: Debt) =>
    Alert.alert(debt.persona, `Pendiente: ${formatMoney(debt.pendiente)}`, [
      {
        text: 'Registrar abono',
        onPress: () => router.push({ pathname: '/abono', params: { kind: 'deuda', id: String(debt.id), title: debt.persona, subtitle: `Pendiente ${formatMoney(debt.pendiente)}` } }),
      },
      {
        text: 'Ya está saldada',
        onPress: () => settle.run(debt.id).catch((error) => Alert.alert('No se pudo guardar', errorMessage(error))),
      },
      { text: 'Cancelar', style: 'cancel' },
    ]);

  const empty = !debts.owedToMe.length && !debts.iOwe.length;

  return (
    <>
      <Stack.Screen options={{ headerRight: () => <HeaderButton icon={icons.plus} label="Anotar deuda" onPress={newDebt} /> }} />
      <Screen refreshing={debts.isRefetching} onRefresh={debts.refetch}>
        {debts.isPending ? (
          <LoadingState />
        ) : debts.error ? (
          <ErrorState message={errorMessage(debts.error)} onRetry={debts.refetch} />
        ) : empty ? (
          <EmptyState icon={icons.people} title="Sin deudas" message="Anota lo que te deben o lo que debes para no perderle la pista." action={{ label: 'Anotar deuda', onPress: newDebt }} />
        ) : (
          <>
            <View style={{ flexDirection: 'row', gap: spacing.md }}>
              <Card tone="brand" style={{ flex: 1 }}>
                <Text variant="overline" color={colors.brandDark}>
                  TE DEBEN
                </Text>
                <Money amount={debts.owedToMeTotal} variant="heading" />
              </Card>
              <Card tone="muted" style={{ flex: 1 }}>
                <Text variant="overline" color={colors.muted}>
                  DEBES
                </Text>
                <Money amount={debts.iOweTotal} variant="heading" />
              </Card>
            </View>
            <DebtList title="Te deben" debts={debts.owedToMe} onPress={openDebt} />
            <DebtList title="Debes" debts={debts.iOwe} onPress={openDebt} />
          </>
        )}
      </Screen>
    </>
  );
}
