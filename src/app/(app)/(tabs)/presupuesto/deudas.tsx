import { router, Stack } from 'expo-router';
import { View } from 'react-native';

import { errorMessage } from '@/core/api/errors';
import type { Debt } from '@/core/api/types';
import { Card, colors, EmptyState, ErrorState, HeaderButton, icons, ListGroup, LoadingState, Money, Screen, SectionHeader, spacing, Text } from '@/design';
import { DebtRow, useDebts } from '@/features/debts';

const newDebt = () => router.push('/nueva-deuda');

const openDebt = (debt: Debt) => router.push({ pathname: '/deuda/[id]', params: { id: String(debt.id) } });

function DebtList({ title, debts }: { title: string; debts: Debt[] }) {
  if (!debts.length) return null;
  return (
    <View style={{ gap: spacing.md }}>
      <SectionHeader title={title} overline />
      <ListGroup>
        {debts.map((debt, index) => (
          <DebtRow key={debt.id} debt={debt} first={index === 0} onPress={() => openDebt(debt)} />
        ))}
      </ListGroup>
    </View>
  );
}

export default function DebtsScreen() {
  const debts = useDebts();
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
            <DebtList title="Te deben" debts={debts.owedToMe} />
            <DebtList title="Debes" debts={debts.iOwe} />
          </>
        )}
      </Screen>
    </>
  );
}
