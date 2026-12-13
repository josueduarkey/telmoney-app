import type { Debt } from '@/core/api/types';
import { colors, IconTile, icons, ListRow, Text, tones } from '@/design';
import { parseISODate } from '@/lib/dates';
import { formatMoney } from '@/lib/money';

type Props = { debt: Debt; first?: boolean; onPress?: () => void };

export function DebtRow({ debt, first, onPress }: Props) {
  const owedToMe = debt.direccion === 'me_deben';
  const due = debt.vence ? `Vence el ${parseISODate(debt.vence).getDate()}` : null;
  return (
    <ListRow
      first={first}
      title={debt.persona}
      subtitle={[debt.descripcion, due, debt.abonado > 0 ? `Abonado ${formatMoney(debt.abonado)}` : null].filter(Boolean).join(' · ')}
      leading={<IconTile icon={icons.people} tone={owedToMe ? tones.green : tones.orange} />}
      trailing={
        <Text variant="amount" tabular color={owedToMe ? colors.brandDark : colors.ink}>
          {formatMoney(debt.pendiente)}
        </Text>
      }
      onPress={onPress}
    />
  );
}
