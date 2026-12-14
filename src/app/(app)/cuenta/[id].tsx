import { router, Stack, useLocalSearchParams } from 'expo-router';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { errorMessage } from '@/core/api/errors';
import type { Movement } from '@/core/api/types';
import { quincena, shortDayLabel, toISODate } from '@/lib/dates';
import { formatMoney } from '@/lib/money';
import {
  Button,
  categoryLabel,
  categoryStyle,
  colors,
  EmptyState,
  ErrorState,
  HeaderButton,
  IconTile,
  icons,
  ListGroup,
  LoadingState,
  Money,
  radii,
  Screen,
  spacing,
  Text,
  tones,
} from '@/design';
import { accountKindLabel, BankMark, shownBalance, useActiveAccounts, useHiddenAccounts } from '@/features/accounts';
import { isExpense, useAccountMovements } from '@/features/movements';
import { RequireWhatsApp } from '@/features/session';

export default function AccountDetailScreen() {
  return (
    <RequireWhatsApp message="Conecta WhatsApp para ver el detalle de la cuenta.">
      <AccountDetail />
    </RequireWhatsApp>
  );
}

function AccountDetail() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const accountId = Number(id);
  const accounts = useActiveAccounts();
  const concealed = useHiddenAccounts();
  const period = quincena();
  const movements = useAccountMovements(accountId, toISODate(period.start), toISODate(new Date()));
  const account = accounts.accounts.find((item) => item.id === accountId);
  const rows = movements.data ?? [];
  const spent = rows.filter(isExpense).reduce((sum, movement) => sum + (movement.monto ?? 0), 0);

  const refresh = () => Promise.all([accounts.refetch(), movements.refetch()]);

  const top = Platform.OS === 'ios' ? { paddingTop: insets.top } : undefined;

  if (accounts.isPending || movements.isPending) {
    return (
      <>
        <Stack.Screen options={{ headerShown: false }} />
        <Screen headerless contentContainerStyle={top}>
          <LoadingState />
        </Screen>
      </>
    );
  }

  if (accounts.error || movements.error || !account) {
    return (
      <>
        <Stack.Screen options={{ headerShown: false }} />
        <Screen headerless contentContainerStyle={top}>
        <View style={styles.back}>
          <HeaderButton icon={icons.back} label="Volver" onPress={() => router.back()} />
        </View>
        <ErrorState message={accounts.error || movements.error ? errorMessage(accounts.error ?? movements.error) : 'No encontramos esa cuenta.'} onRetry={refresh} />
        </Screen>
      </>
    );
  }

  return (
    <>
    <Stack.Screen options={{ headerShown: false }} />
    <Screen headerless refreshing={accounts.isRefetching || movements.isRefetching} onRefresh={refresh} contentContainerStyle={top}>
      <View style={styles.back}>
        <HeaderButton icon={icons.back} label="Volver" onPress={() => router.back()} />
      </View>
      <View style={styles.identity}>
        <View style={styles.mark}>
          <BankMark account={account} height={28} maxWidth={42} />
        </View>
        <View style={{ flex: 1, gap: 2 }}>
          <Text variant="title" accessibilityRole="header" numberOfLines={2}>
            {account.nombre}
          </Text>
          <Text variant="caption" color={colors.muted}>
            {accountKindLabel(account)}
          </Text>
        </View>
      </View>

      <View style={{ gap: 6 }}>
        <Text variant="overline" color={colors.muted}>
          {account.deuda != null ? 'DEBES' : 'SALDO'}
        </Text>
        <Money amount={shownBalance(account)} variant="display" />
        <Text variant="caption" color={colors.muted}>
          Saldo ingresado por ti.
        </Text>
      </View>

      <View style={styles.actions}>
        <Button
          label="Editar saldo"
          icon={icons.pencil}
          variant="tonal"
          size="md"
          onPress={() => router.push({ pathname: '/editar-saldo', params: { id: String(account.id) } })}
          style={{ flex: 1 }}
        />
        <Button
          label={concealed.isHidden(account.id) ? 'Mostrar' : 'Ocultar'}
          icon={concealed.isHidden(account.id) ? icons.eye : icons.eyeOff}
          variant="secondary"
          size="md"
          accessibilityLabel={concealed.isHidden(account.id) ? 'Mostrar cuenta en Inicio' : 'Ocultar cuenta de Inicio'}
          onPress={() => concealed.toggle(account.id)}
          style={{ flex: 1 }}
        />
      </View>
      <Text variant="footnote" color={colors.muted}>
        {concealed.isHidden(account.id)
          ? 'Está oculta: no sale en Inicio ni suma en tu total. Solo cambia en este teléfono.'
          : 'Si la ocultas, no sale en Inicio ni suma en tu total. Solo cambia en este teléfono.'}
      </Text>

      <View style={{ gap: spacing.sm }}>
        <Text variant="caption" color={colors.muted}>
          Movimientos de esta quincena · gastos {formatMoney(spent)}
        </Text>
        {rows.length ? (
          <ListGroup>
            {rows.map((movement, index) => (
              <AccountMovement key={movement.id} movement={movement} first={index === 0} />
            ))}
          </ListGroup>
        ) : (
          <EmptyState icon={icons.list} title="Sin movimientos" message="Esta cuenta no tiene movimientos en la quincena." />
        )}
      </View>
    </Screen>
    </>
  );
}

function AccountMovement({ movement, first }: { movement: Movement; first: boolean }) {
  const transfer = movement.tipo === 'transfer';
  const style = transfer ? { ...tones.slate, symbol: icons.transfer.ios, material: icons.transfer.android } : categoryStyle(movement.categoria);
  const category = categoryLabel(movement.categoria) || (transfer ? 'Transferencia' : 'Movimiento');
  const title = movement.descripcion || category;
  const amount = movement.monto ?? 0;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title}, ${formatMoney(amount)}`}
      onPress={() => router.push({ pathname: '/movimiento/[id]', params: { id: String(movement.id) } })}
      style={({ pressed }) => [styles.row, !first && styles.divider, pressed && { backgroundColor: colors.surfaceAlt }]}
    >
      <IconTile icon={{ ios: style.symbol, android: style.material }} tone={style} />
      <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
        <Text numberOfLines={1}>{title}</Text>
        <Text variant="caption" color={colors.muted} numberOfLines={1}>
          {shortDayLabel(movement.fecha)} · {category}
        </Text>
      </View>
      <Text variant="amount" color={movement.tipo === 'income' ? colors.brandDark : colors.ink} tabular>
        {formatMoney(movement.tipo === 'income' ? amount : -amount, { sign: movement.tipo === 'transfer' ? 'never' : 'always' })}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  back: { alignSelf: 'flex-start', marginLeft: -10 },
  identity: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  mark: {
    width: 52,
    height: 52,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
  },
  actions: { flexDirection: 'row', gap: spacing.sm },
  row: { minHeight: 64, paddingHorizontal: 14, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  divider: { borderTopWidth: StyleSheet.hairlineWidth * 2, borderTopColor: colors.line },
});
