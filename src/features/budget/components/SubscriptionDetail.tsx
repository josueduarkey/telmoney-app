import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { FixedPayment } from '@/core/api/types';
import { Button, categoryStyle, colors, fonts, HeaderButton, icons, spacing, Text } from '@/design';
import { shortDayLabel } from '@/lib/dates';
import { formatMoney } from '@/lib/money';

import { nameInitial } from '../subscriptions';

type Props = {
  item: FixedPayment;
  group: string;
  paying?: boolean;
  removing?: boolean;
  onPay?: () => void;
  onEdit?: () => void;
  onRemove: () => void;
  onClose: () => void;
};

export function SubscriptionDetail({ item, group, paying, removing, onPay, onEdit, onRemove, onClose }: Props) {
  const style = categoryStyle(group);
  const when = item.proximo ? shortDayLabel(item.proximo) : `Día ${item.dia}`;
  const rows: [string, string][] = [
    ['Grupo', group],
    ['Próximo cobro', item.pagado_mes ? `${when} · Pagado` : when],
    ['Se paga con', item.cuenta ?? 'Sin cuenta'],
  ];
  if (item.tipo === 'cuota' && item.cuotas_restantes != null) rows.push(['Cuotas restantes', String(item.cuotas_restantes)]);

  return (
    <SafeAreaView edges={['bottom']} style={styles.safe}>
      <View style={styles.header}>
        <View style={[styles.mark, { backgroundColor: style.tint }]}>
          <Text style={[styles.initial, { color: style.text }]}>{nameInitial(item.nombre)}</Text>
        </View>
        <View style={styles.title}>
          <Text variant="heading" accessibilityRole="header" numberOfLines={2}>
            {item.nombre}
          </Text>
          <Text variant="caption" color={colors.muted} numberOfLines={1}>
            {group}
          </Text>
        </View>
        <HeaderButton icon={icons.close} label="Cerrar" onPress={onClose} />
      </View>
      <View style={styles.amount}>
        <Text variant="title" tabular>
          {item.monto == null ? 'Variable' : formatMoney(item.monto)}
        </Text>
        {item.monto != null ? <Text style={styles.per}>al mes</Text> : null}
      </View>
      <View style={styles.table}>
        {rows.map(([key, value], index) => (
          <View key={key} style={[styles.row, index > 0 && styles.divider]}>
            <Text color={colors.muted}>{key}</Text>
            <Text style={styles.value} numberOfLines={1}>
              {value}
            </Text>
          </View>
        ))}
      </View>
      <Text variant="caption" color={colors.muted}>
        TelMoney no cobra ni cancela: solo te avisa antes del cobro.
      </Text>
      {onPay ? <Button label="Ya pagué" variant="tonal" loading={paying} onPress={onPay} /> : null}
      <View style={styles.actions}>
        {onEdit ? <Button label="Editar" variant="tonal" onPress={onEdit} style={styles.action} /> : null}
        <Button label="Quitar de la lista" variant="dangerText" loading={removing} onPress={onRemove} style={styles.action} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { backgroundColor: colors.surface, paddingHorizontal: spacing.xl, paddingTop: spacing.lg, paddingBottom: spacing.lg, gap: spacing.lg },
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  mark: { width: 40, height: 40, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  initial: { fontFamily: fonts.displaySemibold, fontSize: 16, lineHeight: 20 },
  title: { flex: 1, gap: 2 },
  amount: { flexDirection: 'row', alignItems: 'baseline', gap: spacing.sm },
  per: { fontFamily: fonts.semibold, fontSize: 15, lineHeight: 20, color: colors.muted },
  table: { borderWidth: 1, borderColor: colors.line, borderRadius: 16, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md, minHeight: 48, paddingHorizontal: 14, paddingVertical: 10 },
  divider: { borderTopWidth: 1, borderTopColor: colors.line },
  value: { flexShrink: 1, fontFamily: fonts.medium, textAlign: 'right' },
  actions: { flexDirection: 'row', gap: spacing.sm },
  action: { flex: 1 },
});
