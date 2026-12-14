import { router, Stack } from 'expo-router';

import { errorMessage } from '@/core/api/errors';
import type { FixedPayment } from '@/core/api/types';
import { categoryLabel, ErrorState, IconTile, icons, ListGroup, ListRow, LoadingState, Screen, spacing, Text, tones } from '@/design';
import { periodSummary, QuincenaCard, SubscriptionSection, useFixedPayments, useIncomes } from '@/features/budget';
import { useCategories } from '@/features/categories';
import { EntryFab } from '@/features/entry';
import { isExpense, useMovementsInRange } from '@/features/movements';
import { RequireWhatsApp } from '@/features/session';
import { quincena, toISODate } from '@/lib/dates';

function BudgetContent() {
  const period = quincena();
  const fixed = useFixedPayments();
  const incomes = useIncomes();
  const categories = useCategories();
  const movements = useMovementsInRange(toISODate(period.start), toISODate(period.end));

  const spent = (movements.data ?? []).filter(isExpense).reduce((sum, movement) => sum + (movement.monto ?? 0), 0);
  const summary = periodSummary({ fixed: fixed.data ?? [], incomes: incomes.data?.ingresos ?? [], spent });
  const loading = fixed.isPending || incomes.isPending || movements.isPending;
  const error = fixed.error ?? incomes.error ?? movements.error;
  const refresh = () => Promise.all([fixed.refetch(), incomes.refetch(), movements.refetch()]);

  const categoryName = (item: FixedPayment) => {
    if (item.tipo === 'tarjeta') return 'Tarjeta';
    const found = categories.all.find((category) => category.id === item.id_categoria);
    return categoryLabel(found?.nombre) || 'Otros';
  };

  if (loading || error) {
    return (
      <>
        <Stack.Screen options={{ headerShown: false }} />
        <Screen headerless>{error ? <ErrorState message={errorMessage(error)} onRetry={refresh} /> : <LoadingState />}</Screen>
      </>
    );
  }

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <Screen headerless refreshing={fixed.isRefetching} onRefresh={refresh} contentContainerStyle={{ gap: spacing.xxl }}>
        <Text variant="title" accessibilityRole="header">
          Presupuesto
        </Text>
        <QuincenaCard summary={summary} />
        <SubscriptionSection
          items={fixed.data ?? []}
          categoryName={categoryName}
          onAdd={() => router.push('/nueva-suscripcion')}
          onOpen={(item) => router.push({ pathname: '/suscripcion/[id]', params: { id: String(item.id) } })}
        />
        <ListGroup>
          <ListRow first chevron title="Metas" subtitle="Para qué estás ahorrando" leading={<IconTile icon={icons.target} tone={tones.violet} size={36} />} onPress={() => router.push('/presupuesto/metas')} />
          <ListRow chevron title="Deudas" subtitle="Lo que te deben y lo que debes" leading={<IconTile icon={icons.people} tone={tones.orange} size={36} />} onPress={() => router.push('/presupuesto/deudas')} />
          <ListRow chevron title="Límites" subtitle="Topes por semana o por mes" leading={<IconTile icon={icons.gauge} tone={tones.blue} size={36} />} onPress={() => router.push('/presupuesto/limites')} />
        </ListGroup>
      </Screen>
    </>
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
