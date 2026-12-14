import { router, Stack } from 'expo-router';
import { ScrollView, View } from 'react-native';

import { Button, Card, colors, EmptyState, HeaderButton, icons, ListGroup, Money, Screen, SectionHeader, spacing, Text } from '@/design';
import { AccountCard, useActiveAccounts } from '@/features/accounts';
import { CategoryBreakdown, MovementRow, spendingByCategory, useMovementFeed, useMovementsInRange } from '@/features/movements';
import { RequireWhatsApp, useMe } from '@/features/session';
import { monthName, toISODate } from '@/lib/dates';

const openEntry = () => router.push('/registro');

function monthRange(today = new Date()) {
  return { from: toISODate(new Date(today.getFullYear(), today.getMonth(), 1)), to: toISODate(today) };
}

function HomeContent() {
  const me = useMe();
  const accounts = useActiveAccounts();
  const range = monthRange();
  const month = useMovementsInRange(range.from, range.to);
  const recent = useMovementFeed({});
  const profile = me.data?.vinculado ? me.data : null;
  const today = profile?.hoy;
  const spending = spendingByCategory(month.data ?? []);
  const name = profile?.usuario.nombre?.split(' ')[0];

  const refresh = () => Promise.all([me.refetch(), accounts.refetch(), month.refetch(), recent.refetch()]);

  return (
    <>
      <Stack.Screen
        options={{
          title: name ? `Hola, ${name}` : 'Inicio',
          headerRight: () => <HeaderButton icon={icons.plus} label="Registrar movimiento" onPress={openEntry} />,
        }}
      />
      <Screen refreshing={me.isRefetching} onRefresh={refresh}>
        {accounts.isSuccess && accounts.accounts.length === 0 ? (
          <Card tone="muted">
            <Text variant="bodyStrong">Configura tu cuenta</Text>
            <Text variant="callout" color={colors.muted}>
              Agrega tus cuentas y tu ingreso para saber cuánto puedes gastar cada día.
            </Text>
            <Button label="Empezar" variant="secondary" size="md" onPress={() => router.push('/bienvenida')} />
          </Card>
        ) : null}
        <Card tone="brand">
          <Text variant="overline" color={colors.brandDark}>
            HOY TE QUEDAN
          </Text>
          {today?.disponible != null ? (
            <>
              <Money amount={today.disponible} color={colors.ink} centsColor={colors.brandDark} />
              {today.por_dia != null ? (
                <Text variant="callout" color={colors.inkSoft}>
                  De ${today.por_dia.toFixed(2)} para hoy · gastaste ${(today.gastado ?? 0).toFixed(2)}
                </Text>
              ) : null}
            </>
          ) : (
            <Text variant="callout" color={colors.inkSoft}>
              Dile tus saldos al bot para calcular cuánto puedes gastar hoy.
            </Text>
          )}
          <Button label="Registrar gasto" icon={icons.plus} onPress={openEntry} style={{ marginTop: spacing.sm }} />
        </Card>

        <View style={{ gap: spacing.md }}>
          <SectionHeader title="Tus cuentas" />
          {accounts.accounts.length ? (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: spacing.md }} style={{ marginHorizontal: -spacing.xl }}>
              <View style={{ width: spacing.xl - spacing.md }} />
              {accounts.accounts.map((account) => (
                <AccountCard key={account.id} account={account} />
              ))}
              <View style={{ width: spacing.xl - spacing.md }} />
            </ScrollView>
          ) : (
            <Text variant="callout" color={colors.muted}>
              Aún no tienes cuentas. Agrégalas desde WhatsApp.
            </Text>
          )}
        </View>

        <View style={{ gap: spacing.md }}>
          <SectionHeader
            title={`En qué se fue ${monthName(new Date().getMonth())}`}
            action={{ label: 'Tu semana', onPress: () => router.push('/inicio/reporte') }}
          />
          {spending.total > 0 ? (
            <Card>
              <Money amount={spending.total} variant="title" />
              <CategoryBreakdown slices={spending.slices} />
            </Card>
          ) : (
            <Text variant="callout" color={colors.muted}>
              Todavía no hay gastos este mes.
            </Text>
          )}
        </View>

        <View style={{ gap: spacing.md }}>
          <SectionHeader title="Últimos movimientos" action={{ label: 'Ver todos', onPress: () => router.navigate('/movimientos') }} />
          {recent.data?.length ? (
            <ListGroup>
              {recent.data.slice(0, 5).map((movement, index) => (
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
      </Screen>
    </>
  );
}

export default function HomeScreen() {
  return (
    <RequireWhatsApp message="Conéctalo para ver tu disponible de hoy, tus cuentas y tus últimos gastos.">
      <HomeContent />
    </RequireWhatsApp>
  );
}
