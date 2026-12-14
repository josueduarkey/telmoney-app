import { router, useLocalSearchParams } from 'expo-router';

import { debtToBalance, toCents } from '@/lib/money';
import { isCreditCard, shownBalance, useActiveAccounts, useUpdateAccount } from '@/features/accounts';
import { AmountSheet } from '@/features/entry';
import { LoadingState, Text, colors } from '@/design';
import { View } from 'react-native';

export default function EditBalanceSheet() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const accounts = useActiveAccounts();
  const update = useUpdateAccount();
  const account = accounts.accounts.find((item) => item.id === Number(id));

  if (accounts.isPending || !account) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', backgroundColor: colors.surface }}>
        {accounts.isPending ? <LoadingState /> : <Text variant="callout" color={colors.muted} align="center">No encontramos esa cuenta.</Text>}
      </View>
    );
  }

  const credit = isCreditCard(account);
  return (
    <AmountSheet
      title={credit ? 'Lo que debes' : 'Editar saldo'}
      subtitle={account.nombre}
      submitLabel="Guardar saldo"
      allowZero
      initialCents={toCents(Math.abs(shownBalance(account)))}
      busy={update.isPending}
      onSubmit={(amount) => update.run({ id: account.id, changes: { saldo_actual: credit ? debtToBalance(amount) : amount } })}
      onClose={() => router.back()}
    />
  );
}
