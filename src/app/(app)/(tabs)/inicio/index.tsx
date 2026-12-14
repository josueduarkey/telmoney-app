import { router, Stack } from 'expo-router';
import { View } from 'react-native';

import { Button, Card, colors, EmptyState, icons, ListGroup, Screen, SectionHeader, spacing, Text } from '@/design';
import { useActiveAccounts } from '@/features/accounts';
import { EntryFab } from '@/features/entry';
import { AccountsStrip, BalanceSummary, DailyNumberStrip, HomeHeader, SpendingOverview } from '@/features/home';
import { MovementRow, useMovementFeed } from '@/features/movements';
import { RequireWhatsApp, useDailyNumberModule, useHideBalances, useMe } from '@/features/session';

const RECENT_COUNT = 3;

function HomeContent() {
  const me = useMe();
  const accounts = useActiveAccounts();
  const recent = useMovementFeed({});
  const [hidden, setHidden] = useHideBalances();
  const [dailyNumber] = useDailyNumberModule();
  const profile = me.data?.vinculado ? me.data : null;

  const refresh = () => Promise.all([me.refetch(), accounts.refetch(), recent.refetch()]);

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <Screen headerless refreshing={me.isRefetching} onRefresh={refresh} contentContainerStyle={{ gap: spacing.xxxl }}>
        <HomeHeader name={profile?.usuario.nombre} />

        {accounts.isSuccess && accounts.accounts.length === 0 ? (
          <Card tone="muted">
            <Text variant="bodyStrong">Configura tu cuenta</Text>
            <Text variant="callout" color={colors.muted}>
              Agrega tus cuentas y tu ingreso para saber cuánto puedes gastar cada día.
            </Text>
            <Button label="Empezar" variant="secondary" size="md" onPress={() => router.push('/bienvenida')} />
          </Card>
        ) : (
          <BalanceSummary total={accounts.total} hidden={hidden} onToggle={() => setHidden(!hidden)} />
        )}

        <SpendingOverview />

        <AccountsStrip accounts={accounts.accounts} hidden={hidden} />

        <View style={{ gap: spacing.md }}>
          <SectionHeader title="Últimos movimientos" action={{ label: 'Ver todo', onPress: () => router.navigate('/movimientos') }} />
          {recent.data?.length ? (
            <ListGroup>
              {recent.data.slice(0, RECENT_COUNT).map((movement, index) => (
                <MovementRow
                  key={movement.id}
                  movement={movement}
                  first={index === 0}
                  onPress={() => router.push({ pathname: '/movimiento/[id]', params: { id: String(movement.id) } })}
                />
              ))}
            </ListGroup>
          ) : (
            <EmptyState icon={icons.list} title="Sin movimientos" message="Lo que registres aquí o en WhatsApp aparece en esta lista." />
          )}
        </View>

        {dailyNumber && profile?.hoy ? <DailyNumberStrip today={profile.hoy} /> : null}
      </Screen>
    </>
  );
}

export default function HomeScreen() {
  return (
    <RequireWhatsApp message="Conéctalo para ver tus cuentas y tus últimos gastos.">
      <HomeContent />
      <EntryFab />
    </RequireWhatsApp>
  );
}
