import { router } from 'expo-router';
import { useEffect, useState, type ReactNode } from 'react';
import { Keyboard, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { MovementType } from '@/core/api/types';
import { Button, categoryLabel, categoryStyle, Chip, colors, fonts, HeaderButton, Icon, icons, radii, spacing, Text } from '@/design';
import { BankMark, bankLogo, useActiveAccounts } from '@/features/accounts';
import { useCategories } from '@/features/categories';
import {
  amountLabels,
  clearFeedFilters,
  monthOptions,
  needsWholePeriod,
  orderLabels,
  toQuery,
  typeLabels,
  updateFeedFilters,
  useFeedFilters,
  useMovementFeed,
  useRefinedMovements,
  type AmountRange,
  type FeedOrder,
} from '@/features/movements';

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

const fold = (value: string) => value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

function Choice({
  label,
  selected,
  leading,
  onPress,
}: {
  label: string;
  selected: boolean;
  leading?: ReactNode;
  onPress: () => void;
}) {
  return (
    <Pressable accessibilityRole="radio" accessibilityState={{ checked: selected }} onPress={onPress} style={({ pressed }) => [styles.choice, pressed && { opacity: 0.7 }]}>
      {leading}
      <Text numberOfLines={1} style={styles.choiceLabel}>
        {label}
      </Text>
      {selected ? <Icon name={icons.check} size={18} color={colors.ink} /> : null}
    </Pressable>
  );
}

function CompactSelect({
  title,
  value,
  mark,
  open,
  onToggle,
  query,
  onQuery,
  children,
}: {
  title: string;
  value: string;
  mark?: ReactNode;
  open: boolean;
  onToggle: () => void;
  query: string;
  onQuery: (value: string) => void;
  children: ReactNode;
}) {
  return (
    <View style={styles.select}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${title}, ${value}`}
        accessibilityState={{ expanded: open }}
        onPress={onToggle}
        style={styles.selectButton}
      >
        <Text variant="bodyStrong">{title}</Text>
        <View style={styles.selectValue}>
          {mark}
          <Text variant="callout" color={mark ? colors.ink : colors.muted} numberOfLines={1} style={styles.selectValueText}>
            {value}
          </Text>
        </View>
        <Icon name={icons.chevron} size={18} color={colors.muted} style={{ transform: [{ rotate: open ? '-90deg' : '90deg' }] }} />
      </Pressable>
      {open ? (
        <View style={styles.selectBody}>
          <View style={styles.search}>
            <Icon name={icons.search} size={18} color={colors.muted} />
            <TextInput
              value={query}
              onChangeText={onQuery}
              placeholder="Buscar"
              placeholderTextColor={colors.faint}
              accessibilityLabel={`Buscar ${title.toLowerCase()}`}
              autoCorrect={false}
              style={styles.searchInput}
            />
          </View>
          {children}
        </View>
      ) : null}
    </View>
  );
}

export default function FiltersSheet() {
  const filters = useFeedFilters();
  const categories = useCategories();
  const { accounts } = useActiveAccounts();
  const query = toQuery(filters);
  const whole = needsWholePeriod(filters);
  const paged = useMovementFeed(query, !whole);
  const refined = useRefinedMovements(query, filters, whole);
  const count = (whole ? refined.data : paged.data)?.length ?? 0;
  const counting = whole ? refined.isPending : paged.isPending || paged.hasNextPage;
  const seeLabel = counting ? 'Ver movimientos' : count ? `Ver ${count} ${count === 1 ? 'movimiento' : 'movimientos'}` : 'Sin resultados';
  const list = filters.type === 'income' ? categories.income : filters.type === 'expense' ? categories.expense : categories.all;
  const [picker, setPicker] = useState<'category' | 'account' | null>(null);
  const [categoryQuery, setCategoryQuery] = useState('');
  const [accountQuery, setAccountQuery] = useState('');
  const canClear = filters.type != null || filters.categoryId != null || filters.accountId != null || filters.amount != null || filters.order !== 'recent';

  useEffect(() => {
    Keyboard.dismiss();
  }, [picker]);

  const clearAll = () => {
    clearFeedFilters();
    setPicker(null);
    setCategoryQuery('');
    setAccountQuery('');
  };
  const selectedCategory = list.find((category) => category.id === filters.categoryId);
  const selectedAccount = accounts.find((account) => account.id === filters.accountId);
  const selectedCategoryStyle = selectedCategory ? categoryStyle(selectedCategory.nombre) : null;
  const visibleCategories = list.filter((category) => fold(categoryLabel(category.nombre)).includes(fold(categoryQuery.trim())));
  const visibleAccounts = accounts.filter((account) => fold(account.nombre).includes(fold(accountQuery.trim())));

  return (
    <SafeAreaView edges={['bottom']} style={styles.safe}>
      <View style={styles.header}>
        <Text variant="heading" accessibilityRole="header">
          Filtros
        </Text>
        <View style={styles.headerActions}>
          {canClear ? <HeaderButton icon={icons.trash} label="Limpiar filtros" onPress={clearAll} /> : null}
          <HeaderButton icon={icons.close} label="Cerrar" onPress={() => router.back()} />
        </View>
      </View>

      <ScrollView keyboardShouldPersistTaps="handled" style={{ flex: 1 }} contentContainerStyle={styles.body}>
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
          <CompactSelect
            title="Categoría"
            value={selectedCategory ? categoryLabel(selectedCategory.nombre) : 'Todas'}
            mark={
              selectedCategoryStyle ? (
                <Icon name={{ ios: selectedCategoryStyle.symbol, android: selectedCategoryStyle.material }} size={18} color={selectedCategoryStyle.text} />
              ) : undefined
            }
            open={picker === 'category'}
            query={categoryQuery}
            onQuery={setCategoryQuery}
            onToggle={() => setPicker((current) => (current === 'category' ? null : 'category'))}
          >
            <Choice
              label="Todas"
              selected={filters.categoryId == null}
              onPress={() => {
                updateFeedFilters({ categoryId: undefined });
                setPicker(null);
              }}
            />
            {visibleCategories.map((category) => {
              const style = categoryStyle(category.nombre);
              return (
                <Choice
                  key={category.id}
                  label={categoryLabel(category.nombre)}
                  selected={filters.categoryId === category.id}
                  leading={<Icon name={{ ios: style.symbol, android: style.material }} size={18} color={style.text} />}
                  onPress={() => {
                    updateFeedFilters({ categoryId: toggle(filters.categoryId, category.id) });
                    setPicker(null);
                  }}
                />
              );
            })}
            {categoryQuery.trim() && visibleCategories.length === 0 ? (
              <Text variant="caption" color={colors.muted}>
                Nada con esa búsqueda
              </Text>
            ) : null}
          </CompactSelect>
        ) : null}

        {accounts.length ? (
          <CompactSelect
            title="Cuenta"
            value={selectedAccount?.nombre ?? 'Todas'}
            mark={selectedAccount ? <BankMark account={selectedAccount} height={18} maxWidth={36} /> : undefined}
            open={picker === 'account'}
            query={accountQuery}
            onQuery={setAccountQuery}
            onToggle={() => setPicker((current) => (current === 'account' ? null : 'account'))}
          >
            <Choice
              label="Todas"
              selected={filters.accountId == null}
              onPress={() => {
                updateFeedFilters({ accountId: undefined });
                setPicker(null);
              }}
            />
            {visibleAccounts.map((account) => (
              <Choice
                key={account.id}
                label={account.nombre}
                selected={filters.accountId === account.id}
                leading={<BankMark account={account} height={bankLogo(account.nombre) ? 20 : 16} maxWidth={96} />}
                onPress={() => {
                  updateFeedFilters({ accountId: toggle(filters.accountId, account.id) });
                  setPicker(null);
                }}
              />
            ))}
            {accountQuery.trim() && visibleAccounts.length === 0 ? (
              <Text variant="caption" color={colors.muted}>
                Nada con esa búsqueda
              </Text>
            ) : null}
          </CompactSelect>
        ) : null}

        <Section title="MONTO">
          {(Object.keys(amountLabels) as AmountRange[]).map((range) => (
            <Chip key={range} label={amountLabels[range]} selected={filters.amount === range} onPress={() => updateFeedFilters({ amount: toggle(filters.amount, range) })} />
          ))}
        </Section>

        <Section title="ORDENAR">
          {(Object.keys(orderLabels) as FeedOrder[]).map((order) => (
            <Chip key={order} label={orderLabels[order]} selected={filters.order === order} onPress={() => updateFeedFilters({ order })} />
          ))}
        </Section>
      </ScrollView>

      <View style={styles.actions}>
        <Button label="Limpiar" icon={icons.trash} variant="tonal" onPress={clearAll} style={{ flex: 1 }} />
        <Button label={seeLabel} onPress={() => router.back()} style={{ flex: 2 }} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingLeft: spacing.xl, paddingRight: spacing.md, paddingTop: spacing.lg },
  headerActions: { flexDirection: 'row', alignItems: 'center' },
  body: { padding: spacing.xl, gap: 18 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  select: { gap: spacing.sm },
  selectButton: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surfaceAlt,
  },
  selectValue: { flex: 1, minWidth: 0, flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', gap: 6 },
  selectValueText: { flexShrink: 1 },
  selectBody: { gap: 2, borderWidth: 1, borderColor: colors.line, borderRadius: radii.lg, overflow: 'hidden', backgroundColor: colors.surface },
  search: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
    backgroundColor: colors.surfaceAlt,
  },
  searchInput: { flex: 1, height: 48, fontFamily: fonts.regular, fontSize: 16, color: colors.ink },
  choice: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingHorizontal: 14 },
  choiceLabel: { flex: 1 },
  actions: { flexDirection: 'row', gap: spacing.sm, paddingHorizontal: spacing.xl, paddingTop: spacing.md, paddingBottom: spacing.sm },
});
