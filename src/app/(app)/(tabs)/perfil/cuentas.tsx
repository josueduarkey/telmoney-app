import { router, Stack } from 'expo-router';

import { errorMessage } from '@/core/api/errors';
import { ErrorState, Icon, icons, ListGroup, ListRow, Screen, Skeleton, SkeletonRows, Text, colors } from '@/design';
import { AccountLine, useActiveAccounts, useHiddenAccounts } from '@/features/accounts';
import { RequireWhatsApp, useHideBalances } from '@/features/session';

export default function AccountsScreen() {
  return (
    <RequireWhatsApp message="Conecta WhatsApp para ver tus cuentas.">
      <Accounts />
    </RequireWhatsApp>
  );
}

function Accounts() {
  const accounts = useActiveAccounts();
  const [hidden] = useHideBalances();
  const { isHidden } = useHiddenAccounts();

  return (
    <>
      <Stack.Screen options={{ title: 'Cuentas y bancos', headerBackTitle: 'Perfil' }} />
      <Screen refreshing={accounts.isRefetching} onRefresh={accounts.refetch}>
        {!accounts.data ? (
          accounts.error ? (
            <ErrorState message={errorMessage(accounts.error)} onRetry={accounts.refetch} />
          ) : (
            <Skeleton>
              <SkeletonRows count={3} />
            </Skeleton>
          )
        ) : (
          <ListGroup>
            {accounts.accounts.map((account, index) => (
              <AccountLine key={account.id} account={account} first={index === 0} hidden={hidden} concealed={isHidden(account.id)} />
            ))}
            <ListRow
              first={accounts.accounts.length === 0}
              title="Agregar cuenta"
              leading={<Icon name={icons.plus} size={18} color={colors.ink} />}
              onPress={() => router.push('/nueva-cuenta')}
            />
          </ListGroup>
        )}
        <Text variant="footnote" color={colors.muted}>
          Tú escribes el saldo. Telmoney no se conecta a tu banco ni pide claves.
        </Text>
      </Screen>
    </>
  );
}
