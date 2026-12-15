import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { errorMessage } from '@/core/api/errors';
import { colors, EmptyState, HeaderButton, icons, SheetMessage, spacing, Text } from '@/design';
import { isCreditCard, shownBalance, useActiveAccounts } from '@/features/accounts';
import { AccountPicker, AmountDisplay, Keypad, useAmountInput } from '@/features/entry';
import { isExpense, useMovementsInRange } from '@/features/movements';
import { RequireWhatsApp } from '@/features/session';
import { simulatePurchase, SimulationCard, useAvailableToday, type SimulationRow } from '@/features/simulator';
import { periodRange, untilLabel } from '@/lib/dates';

export default function SimulatorSheet() {
  return (
    <RequireWhatsApp message="Conecta WhatsApp para simular una compra.">
      <Simulator />
    </RequireWhatsApp>
  );
}

function Simulator() {
  const accounts = useActiveAccounts();
  const available = useAvailableToday();
  const range = periodRange('quincena');
  const movements = useMovementsInRange(range.from, range.to);
  const price = useAmountInput();
  const [accountId, setAccountId] = useState<number | null>(null);
  const account = accounts.accounts.find((item) => item.id === accountId) ?? accounts.accounts[0];

  const failed = accounts.error ?? available.error;
  if (!accounts.data || available.data === undefined) {
    return (
      <SheetMessage
        error={failed ? errorMessage(failed) : null}
        onRetry={() => Promise.all([accounts.refetch(), available.refetch()])}
        onClose={() => router.back()}
      />
    );
  }

  const today = available.data;
  const card = account ? isCreditCard(account) : false;
  const rows: SimulationRow[] = [];
  if (account) {
    const balance = shownBalance(account);
    rows.push({ label: card ? `Debes en ${account.nombre}` : account.nombre, before: balance, after: card ? balance + price.amount : balance - price.amount });
  }
  if (today) rows.push({ label: 'Para gastar hoy', before: today.queda, after: today.queda - price.amount });
  if (movements.data) {
    const spent = movements.data.filter(isExpense).reduce((sum, movement) => sum + (movement.monto ?? 0), 0);
    rows.push({ label: 'Gasto quincena', before: spent, after: spent + price.amount });
  }

  const simulation = price.amount
    ? simulatePurchase({
        price: price.amount,
        today,
        account: account ? { name: account.nombre, balance: card ? null : shownBalance(account) } : null,
        until: untilLabel(today?.proximo_ingreso),
      })
    : null;

  return (
    <SafeAreaView edges={['bottom']} style={styles.safe}>
      <View style={styles.header}>
        <View style={{ flex: 1, gap: 2 }}>
          <Text variant="heading" accessibilityRole="header">
            ¿Me alcanza?
          </Text>
          <Text variant="caption" color={colors.muted}>
            Es una prueba: no se anota nada.
          </Text>
        </View>
        <HeaderButton icon={icons.close} label="Cerrar" onPress={() => router.back()} />
      </View>
      {account ? (
        <>
          <AccountPicker label="Con" accounts={accounts.accounts} value={account.id} onChange={setAccountId} />
          <AmountDisplay amount={price.amount} tone="expense" />
          <ScrollView style={styles.result} contentContainerStyle={{ paddingHorizontal: spacing.xl }}>
            <SimulationCard simulation={simulation} rows={rows} />
          </ScrollView>
          <View style={styles.keypad}>
            <Keypad onPress={price.press} />
          </View>
        </>
      ) : (
        <EmptyState
          icon={icons.bank}
          title="Agrega una cuenta primero"
          message="Necesitamos saber cuánto tienes para decirte si te alcanza."
          action={{ label: 'Agregar cuenta', onPress: () => router.replace('/nueva-cuenta') }}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface, gap: spacing.md },
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingHorizontal: spacing.xl, paddingTop: spacing.xl },
  result: { flexGrow: 0, flexShrink: 1 },
  keypad: { marginTop: 'auto', paddingHorizontal: spacing.xl, paddingBottom: spacing.sm },
});
