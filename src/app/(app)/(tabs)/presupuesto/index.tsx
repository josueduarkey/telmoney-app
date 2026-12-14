import { router } from 'expo-router';
import { Alert, View } from 'react-native';

import { errorMessage } from '@/core/api/errors';
import { Card, colors, EmptyState, ErrorState, IconTile, icons, ListGroup, ListRow, LoadingState, Money, Screen, SectionHeader, spacing, Text, tones } from '@/design';
import { FixedPaymentRow, periodSummary, useFixedPayments, useIncomes, useMarkFixedPaid } from '@/features/budget';
import { EntryFab } from '@/features/entry';
import { isExpense, useMovementsInRange } from '@/features/movements';
import { RequireWhatsApp } from '@/features/session';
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

function BudgetContent() {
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
      { text: 'Ya pagué', onPress: () => pay.run(id).catch((e) => Alert.alert('No se pudo guardar', errorMessage(e))) },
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

      <ListGroup>
        <ListRow first chevron title="Metas" subtitle="Para qué estás ahorrando" leading={<IconTile icon={icons.target} tone={tones.violet} size={36} />} onPress={() => router.push('/presupuesto/metas')} />
        <ListRow chevron title="Deudas" subtitle="Lo que te deben y lo que debes" leading={<IconTile icon={icons.people} tone={tones.orange} size={36} />} onPress={() => router.push('/presupuesto/deudas')} />
        <ListRow chevron title="Límites" subtitle="Topes por semana o por mes" leading={<IconTile icon={icons.gauge} tone={tones.blue} size={36} />} onPress={() => router.push('/presupuesto/limites')} />
      </ListGroup>

      <View style={{ gap: spacing.md }}>
        <SectionHeader title="Suscripciones y pagos fijos" />
        {fixed.data?.length ? (
          <ListGroup>
            {fixed.data.map((item, index) => (
              <FixedPaymentRow
                key={item.id}
                item={item}
                first={index === 0}
                paying={pay.isPending && pay.variables?.vars === item.id}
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

export default function BudgetScreen() {
  return (
    <RequireWhatsApp message="Conéctalo para ver tus pagos fijos, metas, deudas y límites.">
      <BudgetContent />
      <EntryFab />
    </RequireWhatsApp>
  );
}
