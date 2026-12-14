import { router, Stack } from 'expo-router';
import { useDeferredValue, useState } from 'react';
import { ActivityIndicator, SectionList, StyleSheet, View } from 'react-native';

import type { MovementType } from '@/core/api/types';
import { errorMessage } from '@/core/api/errors';
import { colors, EmptyState, ErrorState, HeaderButton, icons, LoadingState, Segmented, spacing, Text } from '@/design';
import { groupByDay, MovementRow, useMovementFeed } from '@/features/movements';
import { RequireWhatsApp } from '@/features/session';
import { formatMoney } from '@/lib/money';

type Filter = 'all' | MovementType;

const filters: { value: Filter; label: string }[] = [
  { value: 'all', label: 'Todos' },
  { value: 'expense', label: 'Gastos' },
  { value: 'income', label: 'Ingresos' },
  { value: 'transfer', label: 'Transf.' },
];

function MovementsContent() {
  const [filter, setFilter] = useState<Filter>('all');
  const [search, setSearch] = useState('');
  const query = useDeferredValue(search.trim());
  const feed = useMovementFeed({ type: filter === 'all' ? undefined : filter, search: query || undefined });
  const sections = groupByDay(feed.data ?? []);

  return (
    <>
      <Stack.Screen
        options={{
          headerRight: () => <HeaderButton icon={icons.plus} label="Registrar movimiento" onPress={() => router.push('/registro')} />,
          headerSearchBarOptions: {
            placeholder: 'Buscar en la descripción',
            onChangeText: (event) => setSearch(event.nativeEvent.text),
            onCancelButtonPress: () => setSearch(''),
            hideWhenScrolling: false,
          },
        }}
      />
      <SectionList
        contentInsetAdjustmentBehavior="automatic"
        style={styles.list}
        contentContainerStyle={styles.content}
        sections={sections}
        keyExtractor={(item) => String(item.id)}
        stickySectionHeadersEnabled={false}
        ListHeaderComponent={
          <View style={styles.filters}>
            <Segmented options={filters} value={filter} onChange={setFilter} accessibilityLabel="Tipo de movimiento" />
          </View>
        }
        renderSectionHeader={({ section }) => (
          <View style={styles.sectionHeader}>
            <Text variant="overline" color={colors.muted}>
              {section.title.toUpperCase()}
            </Text>
            <Text variant="caption" color={colors.muted} tabular>
              {formatMoney(section.total, { sign: 'always' })}
            </Text>
          </View>
        )}
        renderItem={({ item, index, section }) => (
          <View style={[styles.item, index === 0 && styles.itemFirst, index === section.data.length - 1 && styles.itemLast]}>
            <MovementRow movement={item} first={index === 0} onPress={() => router.push({ pathname: '/movimiento/[id]', params: { id: String(item.id) } })} />
          </View>
        )}
        ListEmptyComponent={
          feed.isPending ? (
            <LoadingState />
          ) : feed.error ? (
            <ErrorState message={errorMessage(feed.error)} onRetry={feed.refetch} />
          ) : (
            <EmptyState icon={icons.search} title={query ? 'Sin resultados' : 'Sin movimientos'} message={query ? `Nada coincide con «${query}».` : undefined} />
          )
        }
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
  content: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xxxl * 2 },
  filters: { paddingVertical: spacing.md },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', paddingTop: spacing.xl, paddingBottom: spacing.sm },
  item: { borderLeftWidth: 1, borderRightWidth: 1, borderColor: colors.line, overflow: 'hidden' },
  itemFirst: { borderTopWidth: 1, borderTopLeftRadius: 16, borderTopRightRadius: 16 },
  itemLast: { borderBottomWidth: 1, borderBottomLeftRadius: 16, borderBottomRightRadius: 16 },
});

export default function MovementsScreen() {
  return (
    <RequireWhatsApp message="Conéctalo para ver y editar todo lo que registras con el bot.">
      <MovementsContent />
    </RequireWhatsApp>
  );
}
