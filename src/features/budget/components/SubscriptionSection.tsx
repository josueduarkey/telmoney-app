import { Pressable, StyleSheet, View } from 'react-native';

import type { FixedPayment } from '@/core/api/types';
import { categoryStyle, colors, EmptyState, fonts, Icon, icons, Money, radii, spacing, Text } from '@/design';
import { shortDayLabel } from '@/lib/dates';
import { formatMoney } from '@/lib/money';

import { daysUntil, groupSubscriptions, monthlyTotal, nameInitial, nextCharge, nextChargeLabel } from '../subscriptions';

type Props = {
  items: FixedPayment[];
  categoryName: (item: FixedPayment) => string;
  onAdd: () => void;
  onOpen: (item: FixedPayment) => void;
};

function Mark({ name, tint, color }: { name: string; tint: string; color: string }) {
  return (
    <View style={[styles.mark, { backgroundColor: tint }]}>
      <Text style={[styles.initial, { color }]}>{nameInitial(name)}</Text>
    </View>
  );
}

export function SubscriptionSection({ items, categoryName, onAdd, onOpen }: Props) {
  const groups = groupSubscriptions(items, categoryName);
  const total = monthlyTotal(items);
  const upcoming = nextCharge(items);
  const upcomingName = upcoming ? categoryName(upcoming) : '';
  const upcomingStyle = categoryStyle(upcomingName);

  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <Text variant="heading" accessibilityRole="header">
          Suscripciones
        </Text>
        <Pressable accessibilityRole="button" accessibilityLabel="Agregar suscripción" onPress={onAdd} style={styles.add}>
          <Icon name={icons.plus} size={22} />
        </Pressable>
      </View>

      {items.length === 0 ? (
        <EmptyState icon={icons.calendar} title="Sin suscripciones" message="Toca + para anotar Netflix, el internet o lo que pagas cada mes." />
      ) : (
        <>
          <View style={styles.total}>
            <Text variant="overline" color={colors.muted}>
              TOTAL AL MES
            </Text>
            <Money amount={total} variant="title" />
            <View style={styles.bar}>
              {groups
                .filter((group) => group.total > 0)
                .map((group, index, list) => (
                  <View
                    key={group.name}
                    style={{
                      flex: group.total,
                      backgroundColor: categoryStyle(group.name).solid,
                      marginRight: index < list.length - 1 ? 2 : 0,
                    }}
                  />
                ))}
            </View>
            <View style={styles.legend}>
              {groups.map((group) => (
                <View key={group.name} style={styles.legendItem}>
                  <View style={[styles.dot, { backgroundColor: categoryStyle(group.name).solid }]} />
                  <Text variant="caption" numberOfLines={1} style={styles.legendName}>
                    {group.name}
                  </Text>
                  <Text variant="caption" color={colors.muted} tabular>
                    {formatMoney(group.total)}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {upcoming?.proximo ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`${nextChargeLabel(daysUntil(upcoming.proximo))}. ${upcoming.nombre}`}
              onPress={() => onOpen(upcoming)}
              style={[styles.next, { backgroundColor: upcomingStyle.tint }]}
            >
              <View style={styles.nextIcon}>
                <Icon name={icons.calendar} size={22} color={upcomingStyle.solid} />
              </View>
              <View style={styles.nextCopy}>
                <Text variant="footnote" color={upcomingStyle.text} style={styles.nextKicker}>
                  {nextChargeLabel(daysUntil(upcoming.proximo))}
                </Text>
                <Text variant="bodyStrong" numberOfLines={1}>
                  {`${upcoming.nombre}, ${shortDayLabel(upcoming.proximo)}`}
                </Text>
                <Text variant="caption" color={colors.muted} numberOfLines={1}>
                  {upcoming.cuenta ? `Se paga con ${upcoming.cuenta}` : 'Sin cuenta'}
                </Text>
              </View>
              <Text variant="bodyStrong" tabular>
                {upcoming.monto == null ? 'Variable' : formatMoney(upcoming.monto)}
              </Text>
            </Pressable>
          ) : null}

          {groups.map((group) => {
            const style = categoryStyle(group.name);
            return (
              <View key={group.name} style={styles.group}>
                <View style={styles.groupHeader}>
                  <View style={[styles.dot, { backgroundColor: style.solid }]} />
                  <Text variant="bodyStrong" style={styles.legendName}>
                    {group.name}
                  </Text>
                  <Text variant="caption" color={colors.muted} tabular>
                    {`${formatMoney(group.total)} al mes`}
                  </Text>
                </View>
                <View style={styles.list}>
                  {group.items.map((item, index) => (
                    <Pressable
                      key={item.id}
                      accessibilityRole="button"
                      accessibilityLabel={`${item.nombre}, ${item.monto == null ? 'monto variable' : formatMoney(item.monto)}`}
                      onPress={() => onOpen(item)}
                      style={[styles.row, index > 0 && styles.divider]}
                    >
                      <Mark name={item.nombre} tint={style.tint} color={style.text} />
                      <View style={styles.rowCopy}>
                        <Text variant="bodyStrong" numberOfLines={1}>
                          {item.nombre}
                        </Text>
                        <Text variant="caption" color={colors.muted} numberOfLines={1}>
                          {rowSubtitle(item)}
                        </Text>
                      </View>
                      <Text variant="bodyStrong" tabular color={item.pagado_mes ? colors.muted : colors.ink}>
                        {item.monto == null ? 'Variable' : formatMoney(item.monto)}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            );
          })}

          <Text variant="footnote" color={colors.muted}>
            TelMoney no paga ni cancela suscripciones: solo te avisa.
          </Text>
        </>
      )}
    </View>
  );
}

function rowSubtitle(item: FixedPayment) {
  const account = item.cuenta ?? 'Sin cuenta';
  if (item.pagado_mes) return `Pagado · ${account}`;
  const when = item.proximo ? shortDayLabel(item.proximo) : `Día ${item.dia}`;
  return `${when} · ${account}`;
}

const styles = StyleSheet.create({
  section: { gap: spacing.lg },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  add: {
    width: 44,
    height: 44,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  total: { gap: spacing.md, padding: spacing.xl, borderRadius: radii.xl, backgroundColor: colors.surfaceAlt },
  bar: { flexDirection: 'row', height: 8, borderRadius: radii.pill, overflow: 'hidden' },
  legend: { flexDirection: 'row', flexWrap: 'wrap', rowGap: spacing.sm },
  legendItem: { width: '100%', flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  legendName: { flex: 1 },
  dot: { width: 10, height: 10, borderRadius: 5 },
  next: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: spacing.lg, borderRadius: radii.xl },
  nextIcon: { width: 44, height: 44, borderRadius: radii.md, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center' },
  nextCopy: { flex: 1, gap: 2 },
  nextKicker: { fontFamily: fonts.semibold },
  group: { gap: spacing.sm },
  groupHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingHorizontal: 2 },
  list: { borderWidth: 1, borderColor: colors.line, borderRadius: radii.lg, overflow: 'hidden', backgroundColor: colors.surface },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, minHeight: 64, paddingHorizontal: 14, paddingVertical: spacing.md },
  divider: { borderTopWidth: 1, borderTopColor: colors.line },
  rowCopy: { flex: 1, gap: 2 },
  mark: { width: 40, height: 40, borderRadius: radii.sm, alignItems: 'center', justifyContent: 'center' },
  initial: { fontFamily: fonts.displaySemibold, fontSize: 16, lineHeight: 20 },
});
