import { View } from 'react-native';

import type { Goal } from '@/core/api/types';
import { Button, colors, DetailSheet, IconTile, icons, ProgressBar, spacing, tones } from '@/design';
import { shortDayLabel } from '@/lib/dates';
import { formatMoney } from '@/lib/money';

import { goalProgress } from '../progress';

type Props = { goal: Goal; deleting?: boolean; onContribute: () => void; onEdit: () => void; onDelete: () => void; onClose: () => void };

function detailRows(goal: Goal): [string, string][] {
  const rows: [string, string][] = [];
  if (!goal.cumplida) rows.push(['Te falta', formatMoney(Math.max(goal.meta - goal.actual, 0))]);
  rows.push(['Para cuándo', goal.fecha ? shortDayLabel(goal.fecha) : 'Sin fecha']);
  if (goal.ritmo_semanal != null) rows.push(['Por semana', formatMoney(goal.ritmo_semanal)]);
  if (goal.cuenta) rows.push(['Cuenta', goal.cuenta]);
  return rows;
}

export function GoalDetail({ goal, deleting, onContribute, onEdit, onDelete, onClose }: Props) {
  const percent = Math.round(goalProgress(goal) * 100);
  return (
    <DetailSheet
      leading={<IconTile icon={icons.target} tone={goal.cumplida ? tones.green : tones.violet} size={44} />}
      title={goal.nombre}
      subtitle={goal.cumplida ? 'Meta cumplida' : `Llevas ${percent}%`}
      amount={formatMoney(goal.actual)}
      amountNote={`de ${formatMoney(goal.meta)}`}
      rows={detailRows(goal)}
      onClose={onClose}
    >
      <ProgressBar value={goalProgress(goal)} color={goal.cumplida ? colors.brand : colors.accent} label={`${goal.nombre}, ${percent}%`} />
      <Button label="Abonar" onPress={onContribute} />
      <View style={{ flexDirection: 'row', gap: spacing.sm }}>
        <Button label="Editar" variant="tonal" onPress={onEdit} style={{ flex: 1 }} />
        <Button label="Borrar meta" variant="dangerText" loading={deleting} onPress={onDelete} style={{ flex: 1 }} />
      </View>
    </DetailSheet>
  );
}
