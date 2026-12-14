import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { Movement } from '@/core/api/types';
import { Button, categoryLabel, categoryStyle, colors, HeaderButton, IconTile, icons, spacing, Text, tones } from '@/design';
import { shortDayLabel, timeOf } from '@/lib/dates';
import { formatMoney } from '@/lib/money';

import { isIncome, signedAmount } from '../grouping';

type Props = { movement: Movement; deleting?: boolean; onEdit: () => void; onDelete: () => void; onClose: () => void };

const kindNames = { expense: 'Gasto', income: 'Ingreso', transfer: 'Transferencia' } as const;

function detailRows(movement: Movement): [string, string][] {
  const rows: [string, string][] = [['Tipo', kindNames[movement.tipo as keyof typeof kindNames] ?? 'Movimiento']];
  if (movement.tipo === 'transfer') {
    rows.push(['Desde', movement.cuenta ?? '—'], ['Hacia', movement.a_cuenta ?? '—']);
  } else {
    rows.push(['Categoría', categoryLabel(movement.categoria) || 'Otros'], ['Cuenta', movement.cuenta ?? '—']);
  }
  rows.push(['Fecha', shortDayLabel(movement.fecha)]);
  if (timeOf(movement.fecha)) rows.push(['Hora', timeOf(movement.fecha)]);
  return rows;
}

export function MovementDetail({ movement, deleting, onEdit, onDelete, onClose }: Props) {
  const transfer = movement.tipo === 'transfer';
  const style = transfer ? { ...tones.slate, symbol: icons.transfer.ios, material: icons.transfer.android } : categoryStyle(movement.categoria);
  const title = movement.descripcion || categoryLabel(movement.categoria) || kindNames[movement.tipo as keyof typeof kindNames] || 'Movimiento';
  const amount = transfer ? formatMoney(movement.monto ?? 0) : formatMoney(signedAmount(movement), { sign: 'always' });

  return (
    <SafeAreaView edges={['bottom']} style={styles.safe}>
      <View style={styles.header}>
        <IconTile icon={{ ios: style.symbol, android: style.material }} tone={style} size={44} />
        <Text variant="heading" accessibilityRole="header" numberOfLines={2} style={{ flex: 1 }}>
          {title}
        </Text>
        <HeaderButton icon={icons.close} label="Cerrar" onPress={onClose} />
      </View>
      <Text variant="title" tabular color={isIncome(movement) ? colors.brandDark : colors.ink} style={styles.amount}>
        {amount}
      </Text>
      <View style={styles.table}>
        {detailRows(movement).map(([key, value], index) => (
          <View key={key} style={[styles.row, index > 0 && styles.divider]}>
            <Text color={colors.muted}>{key}</Text>
            <Text style={styles.value} numberOfLines={1}>
              {value}
            </Text>
          </View>
        ))}
      </View>
      <View style={styles.actions}>
        <Button label="Editar" variant="tonal" onPress={onEdit} style={{ flex: 1 }} />
        <Button label="Eliminar" variant="dangerText" loading={deleting} onPress={onDelete} style={{ flex: 1 }} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { backgroundColor: colors.surface, paddingHorizontal: spacing.xl, paddingTop: spacing.lg, paddingBottom: spacing.lg, gap: spacing.lg },
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  amount: { fontSize: 32, lineHeight: 36 },
  table: { borderWidth: 1, borderColor: colors.line, borderRadius: 16, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md, minHeight: 48, paddingHorizontal: 14, paddingVertical: 10 },
  divider: { borderTopWidth: 1, borderTopColor: colors.line },
  value: { flexShrink: 1, fontFamily: 'Inter_500Medium', textAlign: 'right' },
  actions: { flexDirection: 'row', gap: spacing.sm },
});
