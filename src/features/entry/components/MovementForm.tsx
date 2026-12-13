import * as Haptics from 'expo-haptics';
import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { errorMessage } from '@/core/api/errors';
import type { Movement, MovementType, NewMovement } from '@/core/api/types';
import { Button, colors, fonts, HeaderButton, icons, radii, Segmented, spacing, Text } from '@/design';
import { useActiveAccounts } from '@/features/accounts';
import { Feedback } from '@/features/auth';
import { useCategories } from '@/features/categories';
import { toCents } from '@/lib/money';

import { useAmountInput } from '../hooks/useAmountInput';
import { useEntryForm } from '../hooks/useEntryForm';
import { AccountPicker } from './AccountPicker';
import { AmountDisplay } from './AmountDisplay';
import { CategoryPicker } from './CategoryPicker';
import { Keypad } from './Keypad';

const types: { value: MovementType; label: string }[] = [
  { value: 'expense', label: 'Gasto' },
  { value: 'income', label: 'Ingreso' },
  { value: 'transfer', label: 'Transferencia' },
];

type Props = {
  title: string;
  initial?: Movement;
  submitLabel?: string;
  busy?: boolean;
  onSubmit: (movement: NewMovement) => Promise<unknown>;
  onClose: () => void;
  onDelete?: () => void;
};

export function MovementForm({ title, initial, submitLabel = 'Guardar', busy, onSubmit, onClose, onDelete }: Props) {
  const amount = useAmountInput(initial ? toCents(initial.monto ?? 0) : 0);
  const form = useEntryForm(initial);
  const categories = useCategories();
  const { accounts } = useActiveAccounts();
  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    setError(null);
    try {
      await onSubmit(form.build(amount.amount));
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      onClose();
    } catch (cause) {
      setError(errorMessage(cause));
    }
  };

  const list = form.type === 'income' ? categories.income : categories.expense;

  return (
    <SafeAreaView edges={['bottom']} style={styles.safe}>
      <View style={styles.header}>
        <Text variant="heading">{title}</Text>
        <View style={{ flexDirection: 'row', gap: spacing.sm }}>
          {onDelete ? <HeaderButton icon={icons.trash} label="Borrar" onPress={onDelete} /> : null}
          <HeaderButton icon={icons.close} label="Cerrar" onPress={onClose} />
        </View>
      </View>

      <View style={styles.padded}>
        <Segmented options={types} value={form.type} onChange={form.changeType} accessibilityLabel="Tipo de movimiento" />
      </View>

      <AmountDisplay amount={amount.amount} tone={form.type} />

      <View style={{ gap: spacing.md }}>
        {form.type === 'transfer' ? (
          <>
            <Text variant="overline" color={colors.muted} style={styles.padded}>
              DE
            </Text>
            <AccountPicker accounts={accounts} value={form.accountId} onChange={form.setAccountId} />
            <Text variant="overline" color={colors.muted} style={styles.padded}>
              A
            </Text>
            <AccountPicker accounts={accounts} value={form.toAccountId} onChange={form.setToAccountId} exclude={form.accountId} />
          </>
        ) : (
          <>
            <CategoryPicker categories={list} value={form.categoryId} onChange={form.setCategoryId} />
            <AccountPicker accounts={accounts} value={form.accountId} onChange={form.setAccountId} />
          </>
        )}
        <View style={styles.padded}>
          <TextInput
            value={form.description}
            onChangeText={form.setDescription}
            placeholder="Descripción (opcional)"
            placeholderTextColor={colors.faint}
            maxLength={80}
            style={styles.note}
          />
        </View>
      </View>

      <View style={[styles.padded, styles.bottom]}>
        {error ? <Feedback message={error} /> : null}
        <Keypad onPress={amount.press} />
        <Button label={submitLabel} loading={busy} disabled={!form.canSave(amount.amount)} onPress={submit} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface, gap: spacing.md },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
  },
  padded: { paddingHorizontal: spacing.xl },
  note: {
    height: 44,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceAlt,
    paddingHorizontal: spacing.lg,
    fontFamily: fonts.regular,
    fontSize: 15,
    color: colors.ink,
  },
  bottom: { marginTop: 'auto', gap: spacing.md, paddingBottom: spacing.sm },
});
