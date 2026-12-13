import { View } from 'react-native';

import type { FixedPayment } from '@/core/api/types';
import { Button, colors, IconTile, ListRow, Text, tones } from '@/design';
import { parseISODate } from '@/lib/dates';
import { formatMoney } from '@/lib/money';

type Props = { item: FixedPayment; first?: boolean; onPay?: () => void; paying?: boolean };

const symbol = { ios: 'arrow.triangle.2.circlepath', android: 'autorenew' } as const;

function dueLabel(item: FixedPayment) {
  if (item.pagado_mes) return 'Pagado este mes';
  if (!item.proximo) return `Cada día ${item.dia}`;
  const date = parseISODate(item.proximo);
  return `Vence el ${date.getDate()}`;
}

export function FixedPaymentRow({ item, first, onPay, paying }: Props) {
  return (
    <ListRow
      first={first}
      title={item.nombre}
      subtitle={[dueLabel(item), item.cuenta].filter(Boolean).join(' · ')}
      leading={<IconTile icon={symbol} tone={item.pagado_mes ? tones.green : tones.pink} />}
      trailing={
        <View style={{ alignItems: 'flex-end', gap: 6 }}>
          <Text variant="amount" tabular color={item.pagado_mes ? colors.muted : colors.ink}>
            {item.monto == null ? 'Variable' : formatMoney(item.monto)}
          </Text>
          {!item.pagado_mes && onPay ? (
            <Button label="Ya pagué" variant="secondary" size="md" loading={paying} onPress={onPay} hitSlop={6} style={{ height: 32, paddingHorizontal: 12 }} />
          ) : null}
        </View>
      }
    />
  );
}
