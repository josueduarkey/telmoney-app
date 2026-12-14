import { View } from 'react-native';

import type { Debt } from '@/core/api/types';
import { Button, DetailSheet, IconTile, icons, spacing, tones } from '@/design';
import { shortDayLabel } from '@/lib/dates';
import { formatMoney } from '@/lib/money';

type Props = {
  debt: Debt;
  settling?: boolean;
  deleting?: boolean;
  onPay: () => void;
  onSettle: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onClose: () => void;
};

function detailRows(debt: Debt): [string, string][] {
  const rows: [string, string][] = [['Total', formatMoney(debt.monto)]];
  if (debt.abonado > 0) rows.push(['Abonado', formatMoney(debt.abonado)]);
  if (debt.descripcion) rows.push(['Nota', debt.descripcion]);
  rows.push(['Para cuándo', debt.vence ? shortDayLabel(debt.vence) : 'Sin fecha']);
  return rows;
}

export function DebtDetail({ debt, settling, deleting, onPay, onSettle, onEdit, onDelete, onClose }: Props) {
  const owedToMe = debt.direccion === 'me_deben';
  return (
    <DetailSheet
      leading={<IconTile icon={icons.people} tone={owedToMe ? tones.green : tones.orange} size={44} />}
      title={debt.persona}
      subtitle={owedToMe ? 'Te debe' : 'Le debes'}
      amount={formatMoney(debt.pendiente)}
      amountNote="pendiente"
      rows={detailRows(debt)}
      onClose={onClose}
    >
      <View style={{ flexDirection: 'row', gap: spacing.sm }}>
        <Button label="Registrar abono" size="md" onPress={onPay} style={{ flex: 1 }} />
        <Button label="Ya se saldó" variant="secondary" size="md" loading={settling} onPress={onSettle} style={{ flex: 1 }} />
      </View>
      <View style={{ flexDirection: 'row', gap: spacing.sm }}>
        <Button label="Editar" variant="tonal" size="md" onPress={onEdit} style={{ flex: 1 }} />
        <Button label="Borrar deuda" variant="dangerText" size="md" loading={deleting} onPress={onDelete} style={{ flex: 1 }} />
      </View>
    </DetailSheet>
  );
}
