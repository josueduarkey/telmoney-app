import { router, Stack } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { errorMessage } from '@/core/api/errors';
import type { CategoryKind } from '@/core/api/types';
import { monthName, toISODate } from '@/lib/dates';
import { formatMoney } from '@/lib/money';
import {
  categoryLabel,
  categoryStyle,
  colors,
  fonts,
  EmptyState,
  ErrorState,
  HeaderButton,
  Icon,
  IconTile,
  icons,
  ListGroup,
  LoadingState,
  Screen,
  Segmented,
  spacing,
  Text,
} from '@/design';
import { movementCountLabel, totalsByCategory, useCategories } from '@/features/categories';
import { monthKey, updateFeedFilters, useMovementsInRange } from '@/features/movements';
import { RequireWhatsApp } from '@/features/session';

export default function CategoriesScreen() {
  return (
    <RequireWhatsApp message="Conecta WhatsApp para ver tus categorías.">
      <Categories />
    </RequireWhatsApp>
  );
}

function Categories() {
  const [kind, setKind] = useState<CategoryKind>('expense');
  const categories = useCategories();
  const today = new Date();
  const from = toISODate(new Date(today.getFullYear(), today.getMonth(), 1));
  const to = toISODate(today);
  const movements = useMovementsInRange(from, to);
  const month = monthName(today.getMonth());
  const monthLabel = month.charAt(0).toLocaleUpperCase('es') + month.slice(1);
  const list = kind === 'income' ? categories.income : categories.expense;
  const totals = totalsByCategory(movements.data ?? [], kind);
  const ranked = [...list].sort(
    (a, b) => (totals.get(b.id)?.amount ?? 0) - (totals.get(a.id)?.amount ?? 0) || a.nombre.localeCompare(b.nombre, 'es'),
  );

  const openCategory = (id: number) => {
    updateFeedFilters({ month: monthKey(today), type: kind, categoryId: id, accountId: undefined, search: '' });
    router.navigate('/movimientos');
  };

  const createCategory = () => router.push({ pathname: '/nueva-categoria', params: { kind } });

  const refresh = () => Promise.all([categories.refetch(), movements.refetch()]);
  const loading = categories.isPending || movements.isPending;
  const error = categories.error ?? movements.error;

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Categorías',
          headerBackTitle: 'Perfil',
          headerRight: () => <HeaderButton icon={icons.plus} label="Nueva categoría" onPress={createCategory} />,
        }}
      />
      <Screen refreshing={categories.isRefetching || movements.isRefetching} onRefresh={refresh}>
        <Segmented
          accessibilityLabel="Tipo de categoría"
          value={kind}
          onChange={setKind}
          options={[
            { value: 'expense', label: 'Gastos' },
            { value: 'income', label: 'Ingresos' },
          ]}
        />
        {loading ? (
          <LoadingState />
        ) : error ? (
          <ErrorState message={errorMessage(error)} onRetry={refresh} />
        ) : (
          <View style={{ gap: spacing.sm }}>
            <Text variant="caption" color={colors.muted}>
              {kind === 'income' ? 'Ingresos' : 'Gastos'} de {monthLabel}
            </Text>
            <ListGroup>
              {ranked.length ? (
                ranked.map((category, index) => {
                  const style = categoryStyle(category.nombre);
                  const total = totals.get(category.id) ?? { amount: 0, count: 0 };
                  return (
                    <Pressable
                      key={category.id}
                      accessibilityRole="button"
                      onPress={() => openCategory(category.id)}
                      style={({ pressed }) => [styles.row, index > 0 && styles.divider, pressed && { backgroundColor: colors.surfaceAlt }]}
                    >
                      <IconTile icon={{ ios: style.symbol, android: style.material }} tone={style} />
                      <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
                        <Text numberOfLines={1} style={{ fontFamily: fonts.semibold }}>
                          {categoryLabel(category.nombre)}
                        </Text>
                        <Text variant="caption" color={colors.muted}>
                          {movementCountLabel(total.count)}
                        </Text>
                      </View>
                      <Text variant="amount" tabular>
                        {formatMoney(total.amount)}
                      </Text>
                      <View style={styles.edit}>
                        {category.protegida ? null : (
                          <Pressable
                            accessibilityRole="button"
                            accessibilityLabel={`Editar ${categoryLabel(category.nombre)}`}
                            hitSlop={12}
                            onPress={() => router.push({ pathname: '/categoria/[id]', params: { id: String(category.id) } })}
                          >
                            <Icon name={icons.pencil} size={18} color={colors.muted} />
                          </Pressable>
                        )}
                      </View>
                    </Pressable>
                  );
                })
              ) : (
                <EmptyState icon={icons.grid} title="Sin categorías" message="Todavía no hay categorías de este tipo." />
              )}
              <Pressable accessibilityRole="button" onPress={createCategory} style={({ pressed }) => [styles.create, pressed && { opacity: 0.7 }]}>
                <View style={styles.createMark}>
                  <Icon name={icons.plus} size={20} />
                </View>
                <Text variant="bodyStrong">Crear categoría</Text>
              </Pressable>
            </ListGroup>
            <Text variant="footnote" color={colors.muted}>
              Toca una categoría para ver sus movimientos, o el lápiz para cambiarla.
            </Text>
          </View>
        )}
      </Screen>
    </>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: 64, paddingHorizontal: 14, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  divider: { borderTopWidth: StyleSheet.hairlineWidth * 2, borderTopColor: colors.line },
  edit: { width: 20, alignItems: 'center' },
  create: { minHeight: 56, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: spacing.md, borderTopWidth: StyleSheet.hairlineWidth * 2, borderTopColor: colors.line },
  createMark: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.lineStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
