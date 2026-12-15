import { router, useLocalSearchParams } from 'expo-router';

import { errorMessage } from '@/core/api/errors';
import { debtToBalance, toCents } from '@/lib/money';
import { isCreditCard, shownBalance, useActiveAccounts, useUpdateAccount } from '@/features/accounts';
import { AmountSheet } from '@/features/entry';
import { SheetMessage } from '@/design';

export default function EditBalanceSheet() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const accounts = useActiveAccounts();
  const update = useUpdateAccount();
  const account = accounts.accounts.find((item) => item.id === Number(id));

  if (!account) {
    return (
      <SheetMessage
        error={accounts.error ? errorMessage(accounts.error) : null}
        onRetry={accounts.refetch}
        missing={accounts.data ? 'No encontramos esa cuenta' : undefined}
        onClose={() => router.back()}
      />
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
