import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { colors, Segmented, spacing, Text, Toggle } from '@/design';
import { DebtForm, useCreateDebt } from '@/features/debts';

type Direction = 'me_deben' | 'debo';

const directions: { value: Direction; label: string }[] = [
  { value: 'me_deben', label: 'Me deben' },
  { value: 'debo', label: 'Debo' },
];

export default function NewDebtSheet() {
  const [direction, setDirection] = useState<Direction>('me_deben');
  const [loan, setLoan] = useState(false);
  const create = useCreateDebt();
  return (
    <DebtForm
      title="Anotar deuda"
      submitLabel="Anotar"
      owedToMe={direction === 'me_deben'}
      busy={create.isPending}
      header={<Segmented options={directions} value={direction} onChange={setDirection} accessibilityLabel="Quién debe" />}
      footer={
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
          <View style={{ flex: 1 }}>
            <Text>Fue un préstamo</Text>
            <Text variant="caption" color={colors.muted}>
              El dinero salió de tu cuenta o ingresó a ella.
            </Text>
          </View>
          <Toggle value={loan} onValueChange={setLoan} />
        </View>
      }
      onSubmit={(draft) => create.run({ ...draft, descripcion: draft.descripcion || undefined, direccion: direction, prestamo: loan })}
      onClose={() => router.back()}
    />
  );
}
