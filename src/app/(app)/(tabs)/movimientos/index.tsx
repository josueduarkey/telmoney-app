import { router, Stack } from 'expo-router';
import { useDeferredValue } from 'react';
import { ActivityIndicator, Platform, SectionList, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { errorMessage } from '@/core/api/errors';
import { Button, colors, EmptyState, ErrorState, fonts, icons, spacing, Text, useBottomSpace } from '@/design';
import { useActiveAccounts } from '@/features/accounts';
import { useCategories } from '@/features/categories';
import { EntryFab } from '@/features/entry';
import {
  activeCount,
  clearFeedFilters,
  FeedSkeleton,
  FeedToolbar,
  groupByDay,
  MovementRow,
  needsWholePeriod,
  periodTotal,
  toQuery,
  typeLabels,
  useFeedFilters,
  useMovementFeed,
  useRefinedMovements,
} from '@/features/movements';
import { RequireWhatsApp } from '@/features/session';
import { formatMoney } from '@/lib/money';

function MovementsContent() {
  const insets = useSafeAreaInsets();
  const bottomSpace = useBottomSpace();
  const filters = useFeedFilters();
  const search = useDeferredValue(filters.search);
  const query = toQuery({ ...filters, search });
  const whole = needsWholePeriod(filters);
  const paged = useMovementFeed(query, !whole);
  const refined = useRefinedMovements(query, filters, whole);
  const feed = whole ? { ...refined, hasNextPage: false, isFetchingNextPage: false, fetchNextPage: () => undefined } : paged;
  const categories = useCategories();
  const { accounts } = useActiveAccounts();
  const movements = feed.data ?? [];
  const sorted = filters.order !== 'recent';
  const sections = sorted
    ? movements.length
      ? [{ title: filters.order === 'highest' ? 'De mayor a menor monto' : 'De menor a mayor monto', total: periodTotal(movements), data: movements }]
      : []
    : groupByDay(movements);
  const filtered = activeCount(filters) > 0;

  const labels = {
    type: filters.type ? typeLabels[filters.type] : undefined,
    category: categories.all.find((category) => category.id === filters.categoryId)?.nombre,
    account: accounts.find((account) => account.id === filters.accountId)?.nombre,
  };

  const header = (
    <View style={styles.header}>
      <View style={styles.titleRow}>
        <Text variant="title" accessibilityRole="header">
          Movimientos
        </Text>
        {feed.isSuccess && !feed.hasNextPage && movements.length ? (
          <Text variant="amount" color={colors.muted} tabular>
            {formatMoney(periodTotal(movements), { sign: 'always' })}
          </Text>
        ) : null}
      </View>
      <FeedToolbar filters={filters} labels={labels} />
    </View>
  );

  const empty = feed.isPending ? (
    <FeedSkeleton />
  ) : feed.error ? (
    <ErrorState message={errorMessage(feed.error)} onRetry={feed.refetch} />
  ) : filtered ? (
    <View style={styles.empty}>
      <EmptyState icon={icons.filter} title="Nada con esos filtros" message="Prueba con otra categoría o cuenta." />
      <Button label="Quitar filtros" variant="tonal" size="md" onPress={clearFeedFilters} style={{ alignSelf: 'center', paddingHorizontal: spacing.xl }} />
    </View>
  ) : (
    <EmptyState
      icon={icons.search}
      title={search ? 'Sin resultados' : 'Sin movimientos'}
      message={search ? `Nada coincide con «${search.trim()}».` : 'Lo que registres aquí o en WhatsApp aparece en esta lista.'}
    />
  );

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <SectionList
        style={[styles.list, Platform.OS === 'android' && { marginTop: insets.top }]}
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[styles.content, { paddingBottom: spacing.xxxl * 2 + bottomSpace }]}
        sections={sections}
        keyExtractor={(item) => String(item.id)}
        stickySectionHeadersEnabled={false}
        ListHeaderComponent={header}
        renderSectionHeader={({ section }) => (
          <View style={styles.sectionHeader}>
            <Text variant="footnote" color={colors.muted} style={{ fontFamily: fonts.medium }}>
              {section.title}
            </Text>
            <Text variant="footnote" color={colors.muted} tabular style={{ fontFamily: fonts.medium }}>
              {formatMoney(section.total, { sign: 'always' })}
            </Text>
          </View>
        )}
        renderItem={({ item, index, section }) => (
          <View style={[styles.item, index === 0 && styles.itemFirst, index === section.data.length - 1 && styles.itemLast]}>
            <MovementRow movement={item} first={index === 0} onPress={() => router.push({ pathname: '/movimiento/[id]', params: { id: String(item.id) } })} />
          </View>
        )}
        ListEmptyComponent={empty}
        onEndReached={() => feed.hasNextPage && !feed.isFetchingNextPage && feed.fetchNextPage()}
        onEndReachedThreshold={0.5}
        ListFooterComponent={feed.isFetchingNextPage ? <ActivityIndicator style={{ margin: spacing.xl }} color={colors.muted} /> : undefined}
        refreshing={feed.isRefetching && !feed.isFetchingNextPage}
        onRefresh={feed.refetch}
      />
    </>
  );
}

const styles = StyleSheet.create({
  list: { flex: 1, backgroundColor: colors.surface },
  content: { paddingHorizontal: spacing.xl, paddingTop: spacing.xl },
  header: { gap: spacing.lg, paddingBottom: spacing.xs },
  titleRow: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', gap: spacing.sm },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', paddingTop: spacing.lg, paddingBottom: spacing.sm },
  item: { borderLeftWidth: 1, borderRightWidth: 1, borderColor: colors.line, overflow: 'hidden' },
  itemFirst: { borderTopWidth: 1, borderTopLeftRadius: 16, borderTopRightRadius: 16 },
  itemLast: { borderBottomWidth: 1, borderBottomLeftRadius: 16, borderBottomRightRadius: 16 },
  empty: { gap: spacing.md, paddingVertical: spacing.xl },
});

export default function MovementsScreen() {
  return (
    <RequireWhatsApp message="Conéctalo para ver y editar todo lo que registras con el bot.">
      <MovementsContent />
      <EntryFab />
    </RequireWhatsApp>
  );
}
