import { Alert, View } from 'react-native';

import { errorMessage } from '@/core/api/errors';
import { Card, colors, EmptyState, ErrorState, icons, ListGroup, LoadingState, Money, Screen, SectionHeader, spacing, Text } from '@/design';
import { FixedPaymentRow, periodSummary, useFixedPayments, useIncomes, useMarkFixedPaid } from '@/features/budget';
import { isExpense, useMovementsInRange } from '@/features/movements';
import { quincena, toISODate } from '@/lib/dates';
import { formatMoney } from '@/lib/money';

function Line({ label, amount, sign }: { label: string; amount: number; sign: '+' | '−' }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
      <Text variant="callout" color={colors.inkSoft}>
        {label}
      </Text>
      <Text variant="amount" tabular>
        {sign} {formatMoney(amount)}
      </Text>
    </View>
  );
}

export default function BudgetScreen() {
  const period = quincena();
  const fixed = useFixedPayments();
  const incomes = useIncomes();
  const movements = useMovementsInRange(toISODate(period.start), toISODate(period.end));
  const pay = useMarkFixedPaid();

  const spent = (movements.data ?? []).filter(isExpense).reduce((sum, m) => sum + (m.monto ?? 0), 0);
  const summary = periodSummary({ fixed: fixed.data ?? [], incomes: incomes.data?.ingresos ?? [], spent });
  const loading = fixed.isPending || incomes.isPending || movements.isPending;
  const error = fixed.error ?? incomes.error ?? movements.error;

  const markPaid = (id: number, name: string) =>
    Alert.alert(`¿Ya pagaste ${name}?`, 'Lo registramos como gasto de hoy.', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Ya pagué', onPress: () => pay.markPaid(id).catch((e) => Alert.alert('No se pudo guardar', errorMessage(e))) },
    ]);

  const refresh = () => Promise.all([fixed.refetch(), incomes.refetch(), movements.refetch()]);

  if (loading || error) {
    return (
      <Screen>
        {error ? <ErrorState message={errorMessage(error)} onRetry={refresh} /> : <LoadingState />}
      </Screen>
    );
  }

  return (
    <Screen refreshing={fixed.isRefetching} onRefresh={refresh}>
      <Card>
        <Text variant="overline" color={colors.muted}>
          {`QUINCENA · ${summary.period.label.toUpperCase()}`}
        </Text>
        <Money amount={Math.max(summary.free, 0)} color={summary.free < 0 ? colors.danger : colors.ink} />
        <Text variant="callout" color={colors.muted}>
          {summary.free < 0
            ? `Te pasaste ${formatMoney(-summary.free)} esta quincena.`
            : `Libre para ${summary.period.daysLeft} días más.`}
        </Text>
        <View style={{ gap: spacing.sm, marginTop: spacing.sm }}>
          <Line label="Ingreso esperado" amount={summary.income} sign="+" />
          <Line label="Gastado" amount={summary.spent} sign="−" />
          <Line label="Por pagar antes del cierre" amount={summary.pendingTotal} sign="−" />
        </View>
      </Card>

      <View style={{ gap: spacing.md }}>
        <SectionHeader title="Suscripciones y pagos fijos" />
        {fixed.data?.length ? (
          <ListGroup>
            {fixed.data.map((item, index) => (
              <FixedPaymentRow
                key={item.id}
                item={item}
                first={index === 0}
                paying={pay.isPending && pay.variables?.id === item.id}
                onPay={() => markPaid(item.id, item.nombre)}
              />
            ))}
          </ListGroup>
        ) : (
          <EmptyState icon={icons.calendar} title="Sin pagos fijos" message="Dile al bot «Netflix 10.99 cada 5» para agregar uno." />
        )}
      </View>
    </Screen>
  );
}
