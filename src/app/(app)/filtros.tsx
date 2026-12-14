import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { MovementType } from '@/core/api/types';
import { Button, categoryLabel, categoryStyle, Chip, colors, HeaderButton, icons, spacing, Text } from '@/design';
import { BankMark, bankLogo, isJustTheBank, useActiveAccounts } from '@/features/accounts';
import { useCategories } from '@/features/categories';
import { clearFeedFilters, monthOptions, toQuery, typeLabels, updateFeedFilters, useFeedFilters, useMovementFeed } from '@/features/movements';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={{ gap: spacing.sm }}>
      <Text variant="overline" color={colors.muted}>
        {title}
      </Text>
      <View style={styles.wrap}>{children}</View>
    </View>
  );
}

const toggle = <T,>(current: T | undefined, value: T) => (current === value ? undefined : value);

export default function FiltersSheet() {
  const filters = useFeedFilters();
  const categories = useCategories();
  const { accounts } = useActiveAccounts();
  const feed = useMovementFeed(toQuery(filters));
  const count = feed.data?.length ?? 0;
  const seeLabel = feed.isPending || feed.hasNextPage ? 'Ver movimientos' : count ? `Ver ${count} ${count === 1 ? 'movimiento' : 'movimientos'}` : 'Sin resultados';
  const list = filters.type === 'income' ? categories.income : filters.type === 'expense' ? categories.expense : categories.all;

  return (
    <SafeAreaView edges={['bottom']} style={styles.safe}>
      <View style={styles.header}>
        <Text variant="heading" accessibilityRole="header">
          Filtros
        </Text>
        <HeaderButton icon={icons.close} label="Cerrar" onPress={() => router.back()} />
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.body}>
        <Section title="MES">
          {monthOptions().map((option) => (
            <Chip key={option.value} label={option.label} selected={filters.month === option.value} onPress={() => updateFeedFilters({ month: option.value })} />
          ))}
        </Section>

        <Section title="TIPO">
          {(Object.keys(typeLabels) as MovementType[]).map((type) => (
            <Chip
              key={type}
              label={typeLabels[type]}
              selected={filters.type === type}
              onPress={() => updateFeedFilters({ type: toggle(filters.type, type), categoryId: undefined })}
            />
          ))}
        </Section>

        {filters.type !== 'transfer' && list.length ? (
          <Section title="CATEGORÍA">
            {list.map((category) => {
              const style = categoryStyle(category.nombre);
              return (
                <Chip
                  key={category.id}
                  label={categoryLabel(category.nombre)}
                  icon={{ ios: style.symbol, android: style.material }}
                  iconColor={style.text}
                  selected={filters.categoryId === category.id}
                  onPress={() => updateFeedFilters({ categoryId: toggle(filters.categoryId, category.id) })}
                />
              );
            })}
          </Section>
        ) : null}

        {accounts.length ? (
          <Section title="CUENTA">
            {accounts.map((account) => (
              <Chip
                key={account.id}
                outline
                label={bankLogo(account.nombre) && isJustTheBank(account.nombre) ? '' : account.nombre}
                accessibilityLabel={account.nombre}
                leading={<BankMark account={account} height={bankLogo(account.nombre) ? 20 : 16} maxWidth={96} />}
                selected={filters.accountId === account.id}
                onPress={() => updateFeedFilters({ accountId: toggle(filters.accountId, account.id) })}
              />
            ))}
          </Section>
        ) : null}
      </ScrollView>

      <View style={styles.actions}>
        <Button label="Limpiar" variant="tonal" onPress={clearFeedFilters} style={{ flex: 1 }} />
        <Button label={seeLabel} onPress={() => router.back()} style={{ flex: 2 }} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingLeft: spacing.xl, paddingRight: spacing.md, paddingTop: spacing.lg },
  body: { padding: spacing.xl, gap: 18 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  actions: { flexDirection: 'row', gap: spacing.sm, paddingHorizontal: spacing.xl, paddingTop: spacing.md, paddingBottom: spacing.sm },
});
