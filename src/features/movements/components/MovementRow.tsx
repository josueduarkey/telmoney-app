import { Pressable, StyleSheet, View } from 'react-native';

import type { Movement } from '@/core/api/types';
import { categoryLabel, categoryStyle, colors, IconTile, icons, spacing, Text, tones, typography } from '@/design';
import { formatMoney } from '@/lib/money';

import { isIncome, signedAmount } from '../grouping';

type Props = { movement: Movement; first?: boolean; onPress?: () => void };

function time(fecha: string) {
  return fecha.length > 10 ? fecha.slice(11, 16) : '';
}

export function MovementRow({ movement, first, onPress }: Props) {
  const transfer = movement.tipo === 'transfer';
  const style = transfer ? { ...tones.slate, symbol: icons.transfer.ios, material: icons.transfer.android } : categoryStyle(movement.categoria);
  const category = categoryLabel(movement.categoria);
  const title = movement.descripcion || category || (transfer ? 'Transferencia' : 'Movimiento');
  const detail = transfer
    ? `${movement.cuenta ?? ''} → ${movement.a_cuenta ?? ''}`
    : [category, movement.cuenta].filter(Boolean).join(' · ');
  const amount = transfer ? formatMoney(movement.monto ?? 0) : formatMoney(signedAmount(movement), { sign: 'always' });

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title}, ${amount}`}
      onPress={onPress}
      style={({ pressed }) => [styles.row, !first && styles.divider, pressed && { backgroundColor: colors.surfaceAlt }]}
    >
      <IconTile icon={{ ios: style.symbol, android: style.material }} tone={style} />
      <View style={styles.text}>
        <Text numberOfLines={1}>{title}</Text>
        <Text variant="caption" color={colors.muted} numberOfLines={1}>
          {detail}
        </Text>
      </View>
      <View style={styles.trailing}>
        <Text variant="amount" color={isIncome(movement) ? colors.brandDark : colors.ink} tabular>
          {amount}
        </Text>
        {time(movement.fecha) ? (
          <Text variant="footnote" color={colors.muted}>
            {time(movement.fecha)}
          </Text>
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 64,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
  },
  divider: { borderTopWidth: StyleSheet.hairlineWidth * 2, borderTopColor: colors.line },
  text: { flex: 1, minWidth: 0, gap: 3 },
  trailing: { alignItems: 'flex-end', gap: 3, minWidth: typography.amount.fontSize * 4 },
});
