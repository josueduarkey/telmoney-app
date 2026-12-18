import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';

import { useOpenOnce } from '@/core/navigation/useOpenOnce';
import { categoryLabel, colors, fonts, Icon, icons, radii, spacing, Text } from '@/design';

import { activeCount, amountLabels, clearFeedFilters, monthOptions, orderLabels, updateFeedFilters, type FeedFilters } from '../filters';

type Labels = { type?: string; category?: string; account?: string };

type Props = { filters: FeedFilters; labels: Labels };

export function FeedToolbar({ filters, labels }: Props) {
  const gate = useOpenOnce();
  const count = activeCount(filters);
  const active = [
    labels.type ? { key: 'type', label: labels.type, clear: { type: undefined } } : null,
    labels.category ? { key: 'category', label: categoryLabel(labels.category), clear: { categoryId: undefined } } : null,
    labels.account ? { key: 'account', label: labels.account, clear: { accountId: undefined } } : null,
    filters.amount ? { key: 'amount', label: amountLabels[filters.amount], clear: { amount: undefined } } : null,
    filters.order !== 'recent' ? { key: 'order', label: orderLabels[filters.order], clear: { order: 'recent' as const } } : null,
  ].filter((chip) => chip != null);

  return (
    <View style={styles.wrap}>
      <View style={styles.searchRow}>
        <View style={styles.search}>
          <Icon name={icons.search} size={20} color={colors.muted} />
          <TextInput
            value={filters.search}
            onChangeText={(search) => updateFeedFilters({ search })}
            placeholder="Buscar"
            placeholderTextColor={colors.faint}
            accessibilityLabel="Buscar un movimiento"
            returnKeyType="search"
            style={styles.input}
          />
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={count ? `Filtros, ${count} activos` : 'Filtros'}
          accessibilityState={{ disabled: gate.disabled }}
          disabled={gate.disabled}
          onPress={() => gate.open('/filtros', 'filtros')}
          style={[styles.filterButton, count > 0 && styles.filterButtonOn, gate.disabled && { opacity: 0.45 }]}
        >
          <Icon name={icons.filter} size={20} color={count ? '#FFFFFF' : colors.ink} />
          <Text variant="callout" color={count ? '#FFFFFF' : colors.ink} style={{ fontFamily: fonts.semibold }}>
            Filtros
          </Text>
          {count ? (
            <View style={styles.badge}>
              <Text variant="overline" color="#FFFFFF" style={{ letterSpacing: 0 }}>
                {count}
              </Text>
            </View>
          ) : null}
        </Pressable>
      </View>

      <View accessibilityRole="radiogroup" accessibilityLabel="Mes" style={styles.months}>
        {monthOptions().map((option) => {
          const on = option.value === filters.month;
          return (
            <Pressable
              key={option.value}
              accessibilityRole="radio"
              accessibilityState={{ checked: on }}
              onPress={() => updateFeedFilters({ month: option.value })}
              style={[styles.month, on && styles.monthOn]}
            >
              <Text variant="caption" color={on ? '#FFFFFF' : colors.ink} numberOfLines={1} style={{ fontFamily: fonts.semibold }}>
                {option.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {active.length ? (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.activeScroll} contentContainerStyle={styles.active}>
          {active.map((chip) => (
            <Pressable
              key={chip.key}
              accessibilityRole="button"
              accessibilityLabel={`Quitar filtro ${chip.label}`}
              onPress={() => updateFeedFilters(chip.clear)}
              style={styles.activeChip}
            >
              <Text variant="footnote" color="#FFFFFF" style={{ fontFamily: fonts.semibold }}>
                {chip.label}
              </Text>
              <Icon name={icons.close} size={14} color="#FFFFFF" />
            </Pressable>
          ))}
          <Pressable accessibilityRole="button" accessibilityLabel="Limpiar filtros" onPress={clearFeedFilters} hitSlop={8} style={styles.clear}>
            <Icon name={icons.trash} size={16} color={colors.muted} />
            <Text variant="footnote" color={colors.muted} style={{ fontFamily: fonts.semibold }}>
              Limpiar
            </Text>
          </Pressable>
        </ScrollView>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.lg },
  searchRow: { flexDirection: 'row', gap: spacing.sm },
  search: {
    flex: 1,
    minWidth: 0,
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: 14,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surfaceAlt,
  },
  input: { flex: 1, height: '100%', fontFamily: fonts.regular, fontSize: 16, color: colors.ink },
  filterButton: {
    height: 48,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surface,
  },
  filterButtonOn: { backgroundColor: colors.ink, borderColor: colors.ink },
  badge: {
    position: 'absolute',
    top: -7,
    right: -7,
    minWidth: 22,
    height: 22,
    paddingHorizontal: 6,
    borderRadius: radii.pill,
    borderWidth: 2,
    borderColor: colors.surface,
    backgroundColor: colors.brandDark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  months: { flexDirection: 'row', gap: 6 },
  month: {
    flex: 1,
    minWidth: 0,
    height: 40,
    paddingHorizontal: 4,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.lineStrong,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  monthOn: { backgroundColor: colors.ink, borderColor: colors.ink },
  activeScroll: { flexGrow: 0, marginHorizontal: -spacing.xl, marginTop: -spacing.xs },
  active: { gap: spacing.sm, paddingHorizontal: spacing.xl, alignItems: 'center' },
  activeChip: {
    height: 32,
    paddingLeft: 12,
    paddingRight: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: radii.pill,
    backgroundColor: colors.ink,
  },
  clear: { height: 32, paddingHorizontal: 6, flexDirection: 'row', alignItems: 'center', gap: 4 },
});
