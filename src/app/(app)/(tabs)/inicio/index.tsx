import { router, Stack } from 'expo-router';
import { View } from 'react-native';

import { errorMessage } from '@/core/api/errors';
import { Button, Card, colors, EmptyState, ErrorState, icons, ListGroup, Screen, SectionHeader, Skeleton, SkeletonRows, spacing, Text } from '@/design';
import { accountsTotal, useActiveAccounts, useHiddenAccounts } from '@/features/accounts';
import { EntryFab } from '@/features/entry';
import { AccountsStrip, BalanceSkeleton, BalanceSummary, DailyNumberStrip, HomeHeader, ModuleLinks, SpendingOverview } from '@/features/home';
import { MovementRow, useMovementFeed, useRefreshMovements } from '@/features/movements';
import { useOpenPendingWelcome } from '@/features/onboarding';
import { RequireWhatsApp, useDailyNumberModule, useHideBalances, useMe, useNightModule, useSimulatorModule } from '@/features/session';

const RECENT_COUNT = 3;

function HomeContent() {
  const me = useMe();
  const accounts = useActiveAccounts();
  const { isHidden } = useHiddenAccounts();
  const shown = accounts.accounts.filter((account) => !isHidden(account.id));
  const recent = useMovementFeed({});
  useOpenPendingWelcome(accounts.data ? accounts.accounts.length : undefined);
  const refreshMovements = useRefreshMovements();
  const [hidden, setHidden] = useHideBalances();
  const [dailyNumber] = useDailyNumberModule();
  const [simulator] = useSimulatorModule();
  const [night] = useNightModule();
  const profile = me.data?.vinculado ? me.data : null;

  const refresh = () => Promise.all([me.refetch(), accounts.refetch(), refreshMovements()]);
  const offline = !accounts.data && !recent.data && accounts.error && recent.error ? accounts.error : null;

  if (offline) {
    return (
      <>
        <Stack.Screen options={{ headerShown: false }} />
        <Screen headerless refreshing={me.isRefetching} onRefresh={refresh} contentContainerStyle={{ gap: spacing.xxxl }}>
          <HomeHeader name={profile?.usuario.nombre} />
          <ErrorState message={errorMessage(offline)} onRetry={refresh} />
        </Screen>
      </>
    );
  }

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <Screen headerless refreshing={me.isRefetching} onRefresh={refresh} contentContainerStyle={{ gap: spacing.xxxl }}>
        <HomeHeader name={profile?.usuario.nombre} />

        {!accounts.data ? (
          accounts.error ? (
            <ErrorState message={errorMessage(accounts.error)} onRetry={accounts.refetch} />
          ) : (
            <BalanceSkeleton />
          )
        ) : accounts.accounts.length === 0 ? (
          <Card tone="muted">
            <Text variant="bodyStrong">Configura tu cuenta</Text>
            <Text variant="callout" color={colors.muted}>
              Agrega tus cuentas y tu ingreso para saber cuánto puedes gastar cada día.
            </Text>
            <Button label="Empezar" variant="secondary" size="md" onPress={() => router.push('/bienvenida')} />
          </Card>
        ) : (
          <BalanceSummary total={accountsTotal(shown)} hidden={hidden} concealed={accounts.accounts.length - shown.length} onToggle={() => setHidden(!hidden)} />
        )}

        <SpendingOverview />

        {accounts.error && !accounts.data ? null : <AccountsStrip accounts={accounts.data ? shown : undefined} hidden={hidden} />}

        <View style={{ gap: spacing.md }}>
          <SectionHeader title="Últimos movimientos" action={{ label: 'Ver todo', onPress: () => router.navigate('/movimientos') }} />
          {!recent.data ? (
            recent.error ? (
              <ErrorState message={errorMessage(recent.error)} onRetry={recent.refetch} />
            ) : (
              <Skeleton>
                <SkeletonRows count={RECENT_COUNT} />
              </Skeleton>
            )
          ) : recent.data.length ? (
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
        <ModuleLinks simulator={simulator} night={night} />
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
