import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { colors, Field, Segmented, spacing, Text, Toggle } from '@/design';
import { useCreateDebt } from '@/features/debts';
import { AmountSheet } from '@/features/entry';

type Direction = 'me_deben' | 'debo';

const directions: { value: Direction; label: string }[] = [
  { value: 'me_deben', label: 'Me deben' },
  { value: 'debo', label: 'Debo' },
];

export default function NewDebtSheet() {
  const [direction, setDirection] = useState<Direction>('me_deben');
  const [person, setPerson] = useState('');
  const [note, setNote] = useState('');
  const [loan, setLoan] = useState(false);
  const create = useCreateDebt();
  return (
    <AmountSheet
      title="Anotar deuda"
      submitLabel="Anotar"
      canSubmit={person.trim().length > 0}
      busy={create.isPending}
      onSubmit={(amount) =>
        create.run({ direccion: direction, persona: person.trim(), monto: amount, descripcion: note.trim() || undefined, prestamo: loan })
      }
      onClose={() => router.back()}
    >
      <Segmented options={directions} value={direction} onChange={setDirection} accessibilityLabel="Quién debe" />
      <Field label={direction === 'me_deben' ? '¿Quién te debe?' : '¿A quién le debes?'} value={person} onChangeText={setPerson} placeholder="Nombre" maxLength={40} />
      <Field label="Nota (opcional)" value={note} onChangeText={setNote} placeholder="Almuerzo del viernes" maxLength={60} />
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
        <View style={{ flex: 1 }}>
          <Text>Fue un préstamo</Text>
          <Text variant="caption" color={colors.muted}>
            El dinero salió o entró a tu cuenta.
          </Text>
        </View>
        <Toggle value={loan} onValueChange={setLoan} />
      </View>
    </AmountSheet>
  );
}
